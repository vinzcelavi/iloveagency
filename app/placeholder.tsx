/** Grey stand-in for a missing picture: never a generated or found image. */
export function Placeholder({ ratio }: { ratio: string }) {
  return <div className="placeholder" style={{ aspectRatio: ratio }} aria-hidden="true" />;
}
