
export default function SectionTitle({
  index,
  eyebrow,
  title,
  lede,
  id,
}) {
  return (
    <header id={id} className="section-title">
      <div className="section-title__meta">
        {index && <span className="section-title__index">{index}</span>}
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <h2 className="section-title__heading">{title}</h2>
      {lede && <p className="section-title__lede">{lede}</p>}
    </header>
  );
}
