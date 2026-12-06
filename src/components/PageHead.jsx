
export default function PageHead({
  index,
  label,
  title,
  lede,
  meta,
  image,
  imageAlt = "",
}) {
  return (
    <header className="page-head">
      <div className="container">
        <p className="eyebrow">
          <span className="eyebrow__dot" aria-hidden="true" />
          {index ? `${index} — ${label}` : label}
        </p>
        <div className="page-head__grid">
          <h1 className="page-head__title">{title}</h1>
          <div className="page-head__aside">
            {lede && <p className="lede">{lede}</p>}
            {meta && <p className="page-head__meta">{meta}</p>}
          </div>
        </div>
      </div>

      {image && (
        <div className="container page-head__media">
          <img src={image} alt={imageAlt} />
        </div>
      )}
    </header>
  );
}
