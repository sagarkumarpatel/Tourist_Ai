const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const mongoose = require("mongoose");
const placeRoutes = require("./routes/places");

dotenv.config({ path: path.join(__dirname, ".env") });

const app = express();
const port = process.env.PORT || 7000;

app.use(cors());
app.use(express.json());

console.log("Cloudinary env present:", {
  name: Boolean(process.env.CLOUDINARY_NAME),
  key: Boolean(process.env.CLOUDINARY_API_KEY),
  secret: Boolean(process.env.CLOUDINARY_API_SECRET),
});

app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "place-service" });
});

app.use("/places", placeRoutes);

app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({ message: err.message || "Server error" });
});

mongoose
  .connect(process.env.MONGODB_URI || "mongodb://localhost:27017/tourism")
  .then(() => {
    app.listen(port, () => {
      console.log(`Place service listening on port ${port}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection failed", err);
  });
