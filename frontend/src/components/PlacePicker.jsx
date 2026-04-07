import PlaceCard from "./PlaceCard.jsx";

export default function PlacePicker({ places, onPick }) {
  return (
    <div>
      <div className="section-title">Pick a place image</div>
      <div className="grid">
        {places.map((place) => (
          <PlaceCard
            key={place.id || place._id}
            place={place}
            onSelect={() => onPick(place.imageUrl)}
          />
        ))}
      </div>
    </div>
  );
}
