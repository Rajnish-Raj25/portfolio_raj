export function PageHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="page-heading">
      <p className="eyebrow">
        <span aria-hidden="true" className="eyebrow-dot" />
        {eyebrow}
      </p>
      <h1>{title}</h1>
      <p className="section-intro">{description}</p>
    </div>
  );
}
