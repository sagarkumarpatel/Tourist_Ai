import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  fetchPlaceById,
  fetchSimilarPlaces,
} from "../services/api.js";
import PlaceCard from "../components/PlaceCard.jsx";
import EmptyState from "../components/EmptyState.jsx";

export default function PlaceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [place, setPlace] = useState(null);
  const [suggested, setSuggested] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetchPlaceById(id)
      .then((data) => {
        if (!active) return;
        setPlace(data.place);
      })
      .catch((err) => setError(err.message));

    fetchSimilarPlaces(id)
      .then((data) => {
        if (!active) return;
        if (Array.isArray(data)) {
          setSuggested(data);
        } else {
          setSuggested([]);
          setMessage(data.message || "No similar places found");
        }
      })
      .catch((err) => setError(err.message));

    return () => {
      active = false;
    };
  }, [id]);

  const meta = useMemo(() => {
    if (!place) return "";
    return [place.city, place.country].filter(Boolean).join(", ");
  }, [place]);

  if (error) {
    return <p>{error}</p>;
  }

  if (!place) {
    return <p>Loading...</p>;
  }

  return (
    <section>
      <div className="section-title">{place.name}</div>
      <div className="recommend-preview-card">
        <img src={place.imageUrl} alt={place.name} />
        <div>
          <div className="card-meta">{meta}</div>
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
        </div>
      </div>

      <div className="section-title">Suggested places</div>
      {message ? (
        <EmptyState title="No similar places" description={message} />
      ) : null}
      {suggested.length ? (
        <div className="grid">
          {suggested.map((item) => (
            <PlaceCard
              key={item.id || item._id}
              place={item}
              onSelect={() => navigate(`/places/${item.id || item._id}`)}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}
