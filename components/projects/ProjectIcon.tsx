/** App icon next to a project title (nothing when the project has none); decorative, since the title beside it names the app. */
export function ProjectIcon({ src, size }: { src?: string; size: number }) {
  if (!src) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="" width={size} height={size} decoding="async" className="flex-none rounded-[22%] border border-line" />
  );
}
