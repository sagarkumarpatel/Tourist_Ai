const preferences = ["beach", "mountain", "city", "culture", "adventure"];

export default function PreferenceSelector({ value, onChange }) {
  return (
    <div>
      <div className="preference-list">
        {preferences.map((pref) => (
          <button
            key={pref}
            className={`preference-item ${value === pref ? "active" : ""}`}
            onClick={() => onChange(pref)}
            type="button"
          >
            {pref}
          </button>
        ))}
      </div>
    </div>
  );
}
