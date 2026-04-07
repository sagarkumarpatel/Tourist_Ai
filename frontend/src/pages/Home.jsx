import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="hero">
      <div className="hero-card">
        <div className="hero-title">Find your next unforgettable trip.</div>
        <p>
          Explore destinations powered by AI. Choose a preference, tap a photo,
          and get tailored recommendations in seconds.
        </p>
        <div style={{ marginTop: "1.5rem" }}>
          <Link className="button" to="/recommend">
            Start recommending
          </Link>
        </div>
      </div>
      <div className="hero-card">
        <div className="section-title">Why Tourism AI?</div>
        <ul>
          <li>Preference-based picks for fast inspiration.</li>
          <li>Image matching for similar destinations.</li>
          <li>Modular services ready to scale.</li>
        </ul>
      </div>
    </section>
  );
}
