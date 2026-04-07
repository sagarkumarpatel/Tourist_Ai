const mongoose = require("mongoose");

const placeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    country: { type: String, required: true },
    city: { type: String, default: "" },
    location: { type: String, default: "" },
    description: { type: String, default: "" },
    rating: { type: Number, default: 0 },
    features: [{ type: String }],
    imageUrl: { type: String, required: true },
  },
  { timestamps: true }
);

placeSchema.index({ name: "text" });

module.exports = mongoose.model("Place", placeSchema);
