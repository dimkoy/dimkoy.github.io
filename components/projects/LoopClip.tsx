"use client";

import { useEffect, useRef } from "react";
import type { ClipMedia } from "@/content/types";
import type { Locale } from "@/lib/i18n/config";
import { useAutoplayInView } from "./useAutoplayInView";

/**
 * Silent looping gameplay clip, captioned with its alt text. Loads and plays only while on screen; with reduced motion it
 * never starts on its own and shows the poster with controls instead. With `seamFade` the picture dips to black at the
 * loop seam, frame-accurately (requestVideoFrameCallback; without it the clip just loops).
 */
export function LoopClip({ clip, locale, className = "" }: { clip: ClipMedia; locale: Locale; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useAutoplayInView(ref);
  const fade = clip.seamFade;

  useEffect(() => {
    const video = ref.current;
    if (!video || !fade || !("requestVideoFrameCallback" in video)) return;
    let id = 0;
    let filter = "";
    const onFrame = (_now: number, frame: VideoFrameCallbackMetadata) => {
      const t = frame.mediaTime;
      const level = video.duration ? Math.min(1, t / fade, (video.duration - t) / fade) : 1;
      const next = level < 1 ? `brightness(${Math.max(level, 0).toFixed(2)})` : "";
      // Written only on change: outside the fades this is a no-op per frame.
      if (next !== filter) video.style.filter = filter = next;
      id = video.requestVideoFrameCallback(onFrame);
    };
    id = video.requestVideoFrameCallback(onFrame);
    return () => video.cancelVideoFrameCallback(id);
  }, [fade]);

  return (
    <figure className={className}>
      <video
        ref={ref}
        className="w-full rounded-xl border border-line bg-surface"
        src={clip.src}
        poster={clip.poster}
        width={clip.width}
        height={clip.height}
        muted
        loop
        playsInline
        preload="none"
        controls={reduced}
      />
      <figcaption className="mt-2 text-xs text-muted">{clip.alt[locale]}</figcaption>
    </figure>
  );
}
