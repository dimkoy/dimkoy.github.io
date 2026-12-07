import {
  AdditiveBlending,
  CanvasTexture,
  Color,
  DoubleSide,
  Group,
  LatheGeometry,
  Mesh,
  MeshBasicMaterial,
  SRGBColorSpace,
  Vector2,
  WebGLRenderer,
  type Material,
  type MeshStandardMaterial,
  type Object3D,
} from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import type { UnitKind } from "@/content/landings/nuclear-wars";

/**
 * The game's 1.9 unit and missile models: GLB exports of the same Blender scenes that ship as
 * NuclearComand/Resources/Units/unit_*.usdz (public/media/nuclear-wars/models). Materials come by name —
 * `Body` (dark metal, kept), `Accent` and `Paint` (placeholders, recolored to the side as UnitModels.recolor does).
 * The flying missile is the silo's missile in its flight look, with the game's teardrop flame (MissileFlame).
 */

export const OWN = "#39ff14";
export const ENEMY = "#ff3b30";

/** Options of every glow, flash and trail: added onto what is behind, never occluding. */
export const ADDITIVE = { blending: AdditiveBlending, depthWrite: false, transparent: true } as const;

const MODEL_DIR = "/media/nuclear-wars/models/";
export type ModelName = UnitKind | "missile";
const FILES: Record<ModelName, string> = {
  silo: "unit_silo.glb",
  radar: "unit_radar.glb",
  abm: "unit_abm.glb",
  submarine: "unit_submarine.glb",
  airbase: "unit_airbase.glb",
  missile: "missile.glb",
};

/** Moving parts by node name: the silo's `hatch` and `missile`, the radar's `dish`. */
export type UnitParts = { root: Object3D; hatch?: Object3D; missile?: Object3D; dish?: Object3D };

/** Emission of the side color on `Accent` and `Paint`, as in UnitModels.recolor. */
const GLOW: Record<string, number> = { Accent: 1.6, Paint: 0.7 };

let loader: GLTFLoader | null = null;
const scenes = new Map<ModelName, Promise<Group>>();
function loadScene(name: ModelName) {
  let scene = scenes.get(name);
  if (!scene) {
    loader ??= new GLTFLoader();
    scene = loader.loadAsync(MODEL_DIR + FILES[name]).then((gltf) => gltf.scene);
    scene.catch(() => scenes.delete(name));
    scenes.set(name, scene);
  }
  return scene;
}

/** Fetches the named GLBs, each file once per page (the sky needs only the 8 KB missile); rejects when one fails. */
export async function loadModels(names: readonly ModelName[]): Promise<Models> {
  const loaded = await Promise.all(names.map(loadScene));
  return new Models(new Map(names.map((name, i) => [name, loaded[i]])));
}

/** Clones share geometry and per-color materials, so a model owns nothing to dispose. */
export class Models {
  private recolored = new Map<string, Material>();

  constructor(private scenes: Map<ModelName, Group>) {}

  private scene(name: ModelName) {
    const scene = this.scenes.get(name);
    if (!scene) throw new Error(`model not loaded: ${name}`);
    return scene;
  }

  /** Unit in a side's color, base on y = 0; the silo's missile starts hidden, as in the game. */
  unit(kind: UnitKind, color = OWN): UnitParts {
    const root = this.scene(kind).clone();
    root.traverse((o) => {
      if (o instanceof Mesh) o.material = this.unitMaterial(o.material, color);
    });
    const part = (name: string) => root.getObjectByName(name);
    const parts: UnitParts = { root, hatch: part("hatch"), missile: part("missile"), dish: part("dish") };
    if (parts.missile) parts.missile.visible = false;
    return parts;
  }

  /** The flying ICBM, nose +Y, center at the origin, 1 long; unlit like the game's FlightLook. */
  missile(color: string): Group {
    const root = this.scene("missile").clone();
    root.traverse((o) => {
      if (o instanceof Mesh) o.material = this.material(`flight-${o.material.name}-${color}`, () =>
        new MeshBasicMaterial({ color: o.material.name === "Accent" ? towardWhite(color, 0.35) : color }));
    });
    return root;
  }

  private unitMaterial(source: MeshStandardMaterial, color: string): Material {
    const glow = GLOW[source.name];
    if (!glow) return source;
    return this.material(`${source.name}-${color}`, () => {
      const m = source.clone();
      m.color.set(color);
      m.emissive.set(color);
      m.emissiveIntensity = glow;
      return m;
    });
  }

  private material(key: string, make: () => Material) {
    let m = this.recolored.get(key);
    if (!m) this.recolored.set(key, (m = make()));
    return m;
  }
}

/** MissileFlame, in missile lengths (missile.glb is 1 long): an orange teardrop around a short pale core. */
const FLAME_PARTS = [
  { length: 0.3252, radius: 0.065, color: new Color(1, 0.52, 0.1), opacity: 0.8 },
  { length: 0.1626, radius: 0.0293, color: new Color(1, 0.94, 0.72), opacity: 1 },
];
let flameShape: { geometry: LatheGeometry; materials: MeshBasicMaterial[] } | null = null;

/**
 * The game's pulsing exhaust, hanging down (−Y) from its origin — put it at the nozzle. `scale` is the missile
 * length in the parent's units. Geometry and materials are shared: nothing to dispose.
 */
export class Flame {
  readonly group = new Group();
  private phase = Math.random() * 10;

  constructor(scale = 1) {
    flameShape ??= {
      // Unit teardrop: r(u) = (1 − u)^0.6 · (0.8 + 0.4 sin πu), from the nozzle (y = 0) to the tip (y = −1).
      geometry: new LatheGeometry(
        Array.from({ length: 11 }, (_, i) => {
          const u = 1 - i / 10;
          return new Vector2((1 - u) ** 0.6 * (0.8 + 0.4 * Math.sin(Math.PI * u)), -u);
        }),
        16,
      ),
      materials: FLAME_PARTS.map((p) => new MeshBasicMaterial({ color: p.color, opacity: p.opacity, transparent: p.opacity < 1, depthWrite: false, side: DoubleSide })),
    };
    FLAME_PARTS.forEach((p, i) => {
      const mesh = new Mesh(flameShape!.geometry, flameShape!.materials[i]);
      mesh.scale.set(p.radius * scale, p.length * scale, p.radius * scale);
      mesh.renderOrder = i;
      this.group.add(mesh);
    });
  }

  /** MissileFlame.flicker at `time` seconds. */
  update(time: number) {
    const φ = this.phase;
    const length = 1 + 0.16 * Math.sin(29 * time + 1.7 * φ) + 0.08 * Math.sin(53 * time + 0.9 * φ);
    const width = 1 + 0.07 * Math.sin(41 * time + 2.3 * φ);
    this.group.scale.set(width, length, width);
  }
}

/** Canvas with a transparent background; `destroy` should end with `releaseRenderer`. */
export function createRenderer(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setClearColor(0x000000, 0);
  return renderer;
}

/** Frees the context with everything uploaded to it (`dispose` alone keeps the context until GC). */
export function releaseRenderer(renderer: WebGLRenderer) {
  renderer.dispose();
  renderer.forceContextLoss();
}

/** A square canvas drawn once into a texture. */
export function canvasTexture(size: number, draw: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  draw(canvas.getContext("2d")!);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

/** RealityKit's `blendTowardWhite`. */
function towardWhite(hex: string, amount: number) {
  return `#${new Color(hex).lerp(new Color("#ffffff"), amount).getHexString()}`;
}

let glow: CanvasTexture | null = null;
/** Soft white radial falloff; tinted by the material color and blended additively. */
export function glowTexture() {
  glow ??= canvasTexture(128, (ctx) => {
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.25, "rgba(255,255,255,0.55)");
    g.addColorStop(0.6, "rgba(255,255,255,0.12)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
  });
  return glow;
}
