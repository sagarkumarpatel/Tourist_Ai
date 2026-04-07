export default function PlaceCard({ place, onSelect }) {
  return (
    <article className="card">
      <button
        className={onSelect ? "card-image" : "card-image disabled"}
        onClick={() => onSelect && onSelect(place)}
        type="button"
      >
        <img src={place.imageUrl} alt={place.name} loading="lazy" />
      </button>
      <div className="card-body">
        <h3 className="card-title">{place.name}</h3>
        <div className="card-meta">
          {[place.city, place.country].filter(Boolean).join(", ")}
        </div>
        {place.location ? (
          <div className="card-meta">{place.location}</div>
        ) : null}
        {place.rating ? (
          <div className="card-meta">Rating: {place.rating.toFixed(1)}</div>
        ) : null}
        {place.description ? (
          <p className="card-description">{place.description}</p>
        ) : null}
        <div className="tag-group">
          {place.features?.map((feature) => (
            <span key={feature} className="tag">
              {feature}
            </span>
          ))}
        </div>
        {onSelect && (
          <button className="button" onClick={() => onSelect(place)}>
            Use Image
          </button>
        )}
      </div>
    </article>
  );
}
