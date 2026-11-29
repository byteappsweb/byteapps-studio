export function ProductIdentity({ product }) {
  return <div className="detail-identity">
    <img className="detail-app-icon" src={product.icon} width="56" height="56" alt="" />
    <h1 id="detail-title">{product.name}</h1>
  </div>;
}

export function ProductFeatures({ title, features, compact = false }) {
  return <section className={`detail-features${compact ? " detail-features--compact" : ""}`} id="features" aria-labelledby="detail-features-title">
    <div className="detail-section-heading">
      {!compact && <p className="detail-eyebrow">Features</p>}
      <h2 id="detail-features-title">{title}</h2>
    </div>
    <div className="detail-feature-grid">
      {features.map(([heading, description, icon]) => <article className="detail-feature" key={heading}>
        {icon && <span className="detail-feature-icon"><img src={`/assets/icons/tabler/${icon}.svg`} width="24" height="24" alt="" /></span>}
        <h3>{heading}</h3><p>{description}</p>
      </article>)}
    </div>
  </section>;
}
