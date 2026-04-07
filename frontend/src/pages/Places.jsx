import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchPlaces, searchPlaces } from "../services/api.js";
import PlaceCard from "../components/PlaceCard.jsx";
import EmptyState from "../components/EmptyState.jsx";

export default function Places() {
  const [places, setPlaces] = useState([]);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState(null);
  const [searching, setSearching] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchPlaces()
      .then((data) => setPlaces(data.places || []))
      .catch((err) => setError(err.message));
  }, []);

  const runSearch = async (value) => {
    const trimmed = value.trim();
    if (!trimmed) {
      setSearchResults(null);
      return;
    }

    try {
      setSearching(true);
      const data = await searchPlaces(trimmed);
      if (Array.isArray(data)) {
        setSearchResults(data);
      } else {
        setSearchResults([]);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSearching(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      runSearch(query);
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  const visiblePlaces = useMemo(() => {
    if (searchResults === null) return places;
    return searchResults;
  }, [places, searchResults]);

  const relatedPlaces = useMemo(() => {
    if (!searchResults || searchResults.length === 0) return [];
    const resultIds = new Set(
      searchResults.map((place) => String(place.id || place._id))
    );
    return places.filter((place) => !resultIds.has(String(place.id || place._id))).slice(0, 4);
  }, [places, searchResults]);

  const handleSearchClick = () => {
    runSearch(query);
  };

  return (
    <section>
      <div className="search-bar">
        <input
          id="place-search"
          className="input search-input"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              handleSearchClick();
            }
          }}
          placeholder="Search places (e.g., go, bali, kyoto)"
        />
        <button
          className="search-button"
          type="button"
          onClick={handleSearchClick}
          aria-label="Search places"
        >
          <span className="search-icon">🔍</span>
        </button>
      </div>

      <div className="section-title">Places you can explore</div>
      {searching ? <p>Searching...</p> : null}
      {error ? <p>{error}</p> : null}
      {visiblePlaces.length === 0 ? (
        <EmptyState
          title="No places found"
          description="Try a different name or clear the search box."
        />
      ) : (
        <div className="grid">
          {visiblePlaces.map((place) => (
            <PlaceCard
              key={place.id || place._id}
              place={place}
              onSelect={() =>
                navigate(`/places/${place.id || place._id}`)
              }
            />
          ))}
        </div>
      )}

      {relatedPlaces.length > 0 ? (
        <>
          <div className="section-title">Related places</div>
          <div className="grid">
            {relatedPlaces.map((place) => (
              <PlaceCard
                key={place.id || place._id}
                place={place}
                onSelect={() =>
                  navigate(`/places/${place.id || place._id}`)
                }
              />
            ))}
          </div>
        </>
      ) : null}
    </section>
  );
}
