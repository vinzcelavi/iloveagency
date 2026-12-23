/** The clients' logos to come: their widths, in units of their height. */
const LOGOS = [3.4, 4.6, 2.8, 5.2, 3.8, 4.2];

/** The clients' logos, still, all grey. */
export function ClientLogos() {
  return (
    <div className="logos" aria-hidden="true">
      {LOGOS.map((width) => (
        <span className="placeholder" style={{ aspectRatio: width }} key={width} />
      ))}
    </div>
  );
}
