export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <p className="section-kicker">{eyebrow}</p>
        <h2 id={id}>{title}</h2>
      </div>
      {description ? <p className="section-intro">{description}</p> : null}
    </div>
  );
}
