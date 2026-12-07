import {
  Box3,
  CircleGeometry,
  DirectionalLight,
  Group,
  HemisphereLight,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Plane,
  RingGeometry,
  Scene,
  Sphere,
  Vector3,
  type WebGLRenderer,
} from "three";
import type { UnitKind } from "@/content/landings/nuclear-wars";
import { ADDITIVE, Flame, OWN, createRenderer, glowTexture, releaseRenderer, type Models, type UnitParts } from "./models";

/**
 * Turntable of the game's unit models. One WebGL canvas covers the whole card grid; each model is drawn with a
 * scissor into its card's `[data-unit-slot]` box, so five models cost one context and the grid can wrap freely.
 */

/** `box` — the slot in canvas pixels from the bottom left (WebGL viewport), measured on resize. */
type Slot = {
  el: HTMLElement;
  box: { x: number; y: number; w: number; h: number };
  model: Group;
  parts: UnitParts;
  flame?: Flame;
  framing: Framing;
  radius: number;
  center: Vector3;
  shownAt: number | null;
};

/**
 * Per-unit shot — a showcase, not the game's proportions. `fit` scales the bounding sphere the camera frames (< 1 —
 * closer), `pad` the neon pad under the model, `elevation` is the camera's angle above the ground (rad), `rock` —
 * instead of a full turn the model sways ±`swing` rad around `yaw`, for a long one that would otherwise face the
 * camera end-on.
 */
type Framing = { fit: number; pad: number; elevation: number; rock?: { yaw: number; swing: number } };
const DEFAULT_FRAMING: Framing = { fit: 1, pad: 1, elevation: 0.38 };
const FRAMING: Partial<Record<UnitKind, Partial<Framing>>> = {
  // A low, wide base (framed without its missile, which flies out of the shot): from higher up its hatch reads.
  silo: { fit: 0.92, elevation: 0.6 },
  // A 2.8-long runway: kept in three-quarter view, from higher up, so the strip and the plane on it read.
  airbase: { fit: 0.96, pad: 0.8, elevation: 0.68, rock: { yaw: -0.75, swing: 0.4 } },
};

const FOV = 28;
/** The radar dish spins on top of the turntable at the game's speed, rad/s. */
const DISH_SPEED = 0.9;
/** The silo launches every `SILO_PERIOD` s, the first time `SILO_DELAY` s after it appears. */
const SILO_PERIOD = 6.5;
const SILO_DELAY = 1.2;

const HALF_FOV = MathUtils.degToRad(FOV / 2);

const easeOutBack = (p: number) => 1 + 2.2 * (p - 1) ** 3 + 1.2 * (p - 1) ** 2;
const smooth = (p: number) => MathUtils.smoothstep(p, 0, 1);

/**
 * SiloLaunchAnimation.pose (models.json of the export), `t` s into a launch, negative — at rest: the hatch slides
 * 0.4 along +X and closes by 3.1 s; the missile rises out of the shaft over 0.2–0.6 s, then — where the game hands
 * over to the flying warhead — it accelerates up out of the frame.
 */
function siloPose({ hatch, missile }: UnitParts, t: number) {
  if (hatch) hatch.position.x = t < 0 ? 0 : t < 2.6 ? 0.4 * smooth(t / 0.3) : 0.4 * (1 - smooth((t - 2.6) / 0.5));
  if (!missile) return;
  missile.visible = t >= 0.2 && t < 1.8;
  missile.position.y = t < 0.65 ? -0.8 + 0.8 * smooth((t - 0.2) / 0.4) : 2.4 * (t - 0.65) ** 2;
}

export class UnitTurntable {
  private renderer: WebGLRenderer;
  private scene = new Scene();
  private camera = new PerspectiveCamera(FOV, 1, 0.05, 50);
  private slots: Slot[];
  private time = 0;
  /** Canvas size, CSS px — what setViewport/setScissor take. */
  private size = { w: 0, h: 0 };

  constructor(
    private canvas: HTMLCanvasElement,
    /** `[data-unit-slot]` elements, the attribute holding the unit kind. */
    slots: HTMLElement[],
    /** Models wait for `show` and scale in; otherwise they are there from the first frame. */
    private animated: boolean,
    models: Models,
  ) {
    this.renderer = createRenderer(canvas);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setScissorTest(true);
    // One clear of the whole canvas per frame, not another one per slot.
    this.renderer.autoClear = false;
    // Nothing below the ground: the silo's missile waits in a shaft the model has no walls for.
    this.renderer.clippingPlanes = [new Plane(new Vector3(0, 1, 0), 0.001)];

    this.scene.add(new HemisphereLight("#e8ffe0", "#06140a", 1.6));
    const key = new DirectionalLight("#ffffff", 2.8);
    key.position.set(3, 5, 4);
    this.scene.add(key);
    const rim = new DirectionalLight(OWN, 2.2);
    rim.position.set(-3, 2, -4);
    this.scene.add(rim);

    this.slots = slots.map((el) => {
      const kind = el.dataset.unitSlot as UnitKind;
      const parts = models.unit(kind);
      const model = new Group();
      model.add(parts.root);
      const framing = { ...DEFAULT_FRAMING, ...FRAMING[kind] };
      // Framed on the unit itself: the silo's missile (out of the hatch in the file) leaves the shot at launch.
      const box = new Box3();
      for (const child of parts.root.children) if (child !== parts.missile) box.expandByObject(child);
      const bounds = box.getBoundingSphere(new Sphere());
      let flame: Flame | undefined;
      if (parts.missile) {
        // Under the missile's base, 0.78 long in silo units (models.json: missile_flame × 0.78).
        flame = new Flame(0.78);
        flame.group.position.y = 0.12;
        parts.missile.add(flame.group);
      }
      const r = bounds.radius;
      const padRadius = r * framing.pad;
      // Neon pad under the model: a soft glow and a thin ring.
      const pad = new Mesh(
        new CircleGeometry(padRadius * 1.15, 64),
        new MeshBasicMaterial({ map: glowTexture(), color: OWN, opacity: 0.35, ...ADDITIVE }),
      );
      pad.rotation.x = -Math.PI / 2;
      const ring = new Mesh(
        new RingGeometry(padRadius * 0.98, padRadius, 96),
        new MeshBasicMaterial({ color: OWN, opacity: 0.5, ...ADDITIVE }),
      );
      ring.rotation.x = -Math.PI / 2;
      model.add(pad, ring);
      model.visible = false;
      this.scene.add(model);
      return { el, box: { x: 0, y: 0, w: 0, h: 0 }, model, parts, flame, framing, radius: r, center: bounds.center, shownAt: null };
    });
  }

  /**
   * Sizes the canvas and measures the slots against it. The canvas covers the grid and moves with it, so the
   * boxes only change when the grid is resized — no layout reads per frame.
   */
  resize(w: number, h: number) {
    this.renderer.setSize(w, h, false);
    this.size = { w, h };
    const canvas = this.canvas.getBoundingClientRect();
    for (const s of this.slots) {
      const r = s.el.getBoundingClientRect();
      s.box = { x: r.left - canvas.left, y: canvas.bottom - r.bottom, w: r.width, h: r.height };
    }
  }

  /** Starts the scale-in of each model, staggered. */
  show() {
    this.slots.forEach((s, i) => (s.shownAt ??= this.time + i * 0.12));
  }

  /** `dt` 0 renders a still frame. */
  render(dt: number) {
    this.time += dt;
    this.renderer.setScissor(0, 0, this.size.w, this.size.h);
    this.renderer.setViewport(0, 0, this.size.w, this.size.h);
    this.renderer.clear();

    for (const [i, s] of this.slots.entries()) {
      const { x, y, w, h } = s.box;
      if (!w || !h) continue;
      this.renderer.setScissor(x, y, w, h);
      this.renderer.setViewport(x, y, w, h);

      const shown = s.shownAt === null ? (this.animated ? 0 : 1) : MathUtils.clamp((this.time - s.shownAt) / 0.8, 0, 1);
      if (shown <= 0) continue;
      s.model.scale.setScalar(Math.max(easeOutBack(shown), 0.001));
      const { fit, elevation, rock } = s.framing;
      s.model.rotation.y = rock ? rock.yaw + rock.swing * Math.sin(this.time * 0.45) : 0.6 + i * 0.9 + this.time * 0.45;
      if (s.parts.dish) s.parts.dish.rotation.y = this.time * DISH_SPEED;
      if (s.parts.missile) {
        const t = this.animated && s.shownAt !== null ? (this.time - s.shownAt - SILO_DELAY) % SILO_PERIOD : -1;
        siloPose(s.parts, t);
        s.flame?.update(this.time);
      }

      // Fit the bounding sphere into the box, looking down a little.
      this.camera.aspect = w / h;
      const distance = (s.radius * fit * 1.12) / Math.sin(Math.min(HALF_FOV, Math.atan(Math.tan(HALF_FOV) * this.camera.aspect)));
      this.camera.position.set(0, s.center.y + Math.sin(elevation) * distance, Math.cos(elevation) * distance);
      this.camera.lookAt(0, s.center.y * 0.8, 0);
      this.camera.updateProjectionMatrix();

      for (const other of this.slots) other.model.visible = other === s;
      this.renderer.render(this.scene, this.camera);
    }
  }

  destroy() {
    releaseRenderer(this.renderer);
  }
}
