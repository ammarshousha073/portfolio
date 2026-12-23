/* The files in /public/work are already sized and compressed, so they are served as they are. */
export function Pic({ n, w, h, alt, eager, className }: { n: string; w: number; h: number; alt: string; eager?: boolean; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/work/${n}.webp`} width={w} height={h} alt={alt} loading={eager ? undefined : "lazy"} fetchPriority={eager ? "high" : undefined} decoding={eager ? "sync" : "async"} draggable={false} className={className} />;
}
