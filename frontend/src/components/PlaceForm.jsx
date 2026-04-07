import { useState } from "react";
import { createPlace, uploadPlaceImage } from "../services/api.js";

const defaultForm = {
  name: "",
  country: "",
  city: "",
  location: "",
  description: "",
  rating: "",
  features: "",
};

export default function PlaceForm({ onCreated }) {
  const [form, setForm] = useState(defaultForm);
  const [imageFile, setImageFile] = useState(null);
  const [imageUrl, setImageUrl] = useState("");
  const [status, setStatus] = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleUpload = async () => {
    if (!imageFile) return;
    try {
      setUploading(true);
      setStatus("");
      const data = await uploadPlaceImage(imageFile);
      setImageUrl(data.imageUrl);
      setStatus("Image uploaded. Now save the place details.");
    } catch (err) {
      setStatus(err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!imageUrl) {
      setStatus("Upload an image first.");
      return;
    }

    const payload = {
      ...form,
      rating: form.rating ? Number(form.rating) : 0,
      features: form.features
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      imageUrl,
    };

    try {
      setSaving(true);
      setStatus("");
      const data = await createPlace(payload);
      setStatus("Place saved.");
      setForm(defaultForm);
      setImageFile(null);
      setImageUrl("");
      if (onCreated) onCreated(data.place);
    } catch (err) {
      setStatus(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="upload-card">
      <form className="place-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label htmlFor="name">Place name</label>
          <input
            id="name"
            name="name"
            className="input"
            value={form.name}
            onChange={handleChange}
            placeholder="Santorini Sunset"
            required
          />
        </div>
        <div className="form-row">
          <label htmlFor="country">Country</label>
          <input
            id="country"
            name="country"
            className="input"
            value={form.country}
            onChange={handleChange}
            placeholder="Greece"
            required
          />
        </div>
        <div className="form-row">
          <label htmlFor="city">City</label>
          <input
            id="city"
            name="city"
            className="input"
            value={form.city}
            onChange={handleChange}
            placeholder="Oia"
          />
        </div>
        <div className="form-row">
          <label htmlFor="location">Location</label>
          <input
            id="location"
            name="location"
            className="input"
            value={form.location}
            onChange={handleChange}
            placeholder="Caldera cliffs"
          />
        </div>
        <div className="form-row">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            className="input textarea"
            value={form.description}
            onChange={handleChange}
            placeholder="Short highlight about this place"
          />
        </div>
        <div className="form-row">
          <label htmlFor="rating">Rating (0-5)</label>
          <input
            id="rating"
            name="rating"
            className="input"
            type="number"
            min="0"
            max="5"
            step="0.1"
            value={form.rating}
            onChange={handleChange}
            placeholder="4.8"
          />
        </div>
        <div className="form-row">
          <label htmlFor="features">Features (comma separated)</label>
          <input
            id="features"
            name="features"
            className="input"
            value={form.features}
            onChange={handleChange}
            placeholder="beach, city, culture"
          />
        </div>

        <div className="form-row">
          <label htmlFor="image">Place image</label>
          <input
            id="image"
            className="input"
            type="file"
            accept="image/*"
            onChange={(event) => setImageFile(event.target.files?.[0] || null)}
          />
        </div>

        <div className="upload-actions">
          <button
            className="button"
            type="button"
            onClick={handleUpload}
            disabled={!imageFile || uploading}
          >
            {uploading ? "Uploading..." : "Upload image"}
          </button>
          {imageUrl ? (
            <button
              className="button secondary"
              type="button"
              onClick={() => navigator.clipboard.writeText(imageUrl)}
            >
              Copy image URL
            </button>
          ) : null}
        </div>

        {imageUrl ? (
          <div className="upload-preview">
            <img src={imageUrl} alt="Uploaded preview" />
            <div className="card-meta">{imageUrl}</div>
          </div>
        ) : null}

        <div className="form-actions">
          <button className="button" type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save place"}
          </button>
        </div>

        {status ? <div className="status">{status}</div> : null}
       </form>
     </div>
   );
 }
