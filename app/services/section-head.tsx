/** A section's label, in the first third, then its title. */
export function SectionHead({ id, label, title }: { id: string; label: string; title: string }) {
  return (
    <div className="split">
      <p className="label">{label}</p>
      <h2 className="h2" id={id}>
        {title}
      </h2>
    </div>
  );
}
