function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div
      className={`section-heading ${centered ? 'section-heading--center' : ''}`}
    >
      {eyebrow && <p className="section-heading__eyebrow">{eyebrow}</p>}
      <h2 className="section-heading__title">{title}</h2>
      {description && <p className="section-heading__desc">{description}</p>}
    </div>
  );
}

export default SectionHeading;
