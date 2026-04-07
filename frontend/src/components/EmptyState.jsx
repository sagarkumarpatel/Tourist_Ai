export default function EmptyState({ title, description }) {
  return (
    <div className="hero-card empty-state">
      <h3 className="card-title">{title}</h3>
      <p>{description}</p>
    </div>
  );
}
