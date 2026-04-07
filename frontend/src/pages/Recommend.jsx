import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { fetchPlaces, fetchPlacesByVibe } from "../services/api.js";
import PlaceCard from "../components/PlaceCard.jsx";
import PreferenceSelector from "../components/PreferenceSelector.jsx";
import PlacePicker from "../components/PlacePicker.jsx";
import EmptyState from "../components/EmptyState.jsx";

export default function Recommend() {
  const [pref, setPref] = useState("beach");
  const [imageUrl, setImageUrl] = useState("");
  const [places, setPlaces] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchParams] = useSearchParams();
  const topRef = useRef(null);

  useEffect(() => {
    fetchPlaces()
      .then((data) => setPlaces(data.places || []))
      .catch((err) => setError(err.message));
  }, []);

  useEffect(() => {
    const urlImage = searchParams.get("imageUrl");
    if (urlImage) {
      setImageUrl(urlImage);
      requestRecommendations(urlImage);
      topRef.current?.scrollIntoView({ behavior: "smooth" });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const selectedPlace = useMemo(
    () => places.find((place) => place.imageUrl === imageUrl),
    [imageUrl, places]
  );

  const requestRecommendations = async (imageOverride) => {
    try {
      setLoading(true);
      setError("");
      const vibe = pref;
      const data = await fetchPlacesByVibe(vibe);
      if (Array.isArray(data)) {
        setRecommendations(data);
      } else {
        setRecommendations([]);
        setError(data.message || "No places found for this vibe");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePickImage = (url) => {
    setImageUrl(url);
    requestRecommendations(url);
    topRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section ref={topRef}>
      <div className="section-title">Pick your vibe</div>
      <PreferenceSelector
        value={pref}
        onChange={(value) => {
          setPref(value);
          requestRecommendations();
        }}
      />

      <div className="section-title">Top matches</div>
      {recommendations.length === 0 ? (
        <EmptyState
          title="No matches yet"
          description="Choose a vibe to see matching places."
        />
      ) : (
        <div className="grid">
          {recommendations.map((place) => (
            <PlaceCard
              key={place.id || place._id}
              place={place}
              onSelect={() => handlePickImage(place.imageUrl)}
            />
          ))}
        </div>
      )}

      {selectedPlace ? (
        <div className="recommend-preview">
          <div className="section-title">Using image from</div>
          <div className="recommend-preview-card">
            <img src={selectedPlace.imageUrl} alt={selectedPlace.name} />
            <div>
              <h3 className="card-title">{selectedPlace.name}</h3>
              <div className="card-meta">
                {[selectedPlace.city, selectedPlace.country]
                  .filter(Boolean)
                  .join(", ")}
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {places.length ? (
        <div style={{ marginTop: "2rem" }}>
          <PlacePicker places={places} onPick={handlePickImage} />
        </div>
      ) : (
        <EmptyState
          title="No places loaded"
          description="Seed the place service to unlock image-based picks."
        />
      )}

      {error ? <p>{error}</p> : null}
    </section>
  );
}
