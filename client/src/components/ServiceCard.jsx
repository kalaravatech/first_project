export default function ServiceCard({ Icon, title, description }) {
  return (
    <article className="card service-card">
      <div className="service-card__icon" aria-hidden="true">
        <Icon />
      </div>
      <h3 className="service-card__title">{title}</h3>
      <p className="service-card__description">{description}</p>
    </article>
  );
}
