const express = require("express");
const multer = require("multer");
const cloudinary = require("../config/cloudinary");
const Place = require("../models/Place");
const placesSeed = require("../data/places.json");

const upload = multer({ storage: multer.memoryStorage() });

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const places = await Place.find();
    res.json({ places });
  } catch (err) {
    next(err);
  }
});

router.get("/search", async (req, res, next) => {
  try {
    const query = (req.query.q || "").trim();
    if (!query) {
      return res.status(400).json({ message: "Query is required" });
    }

    const regex = new RegExp(query, "i");
    const places = await Place.find({
      $or: [{ name: regex }, { features: regex }],
    })
      .select("name country city location imageUrl rating features description")
      .limit(20);

    if (places.length === 0) {
      return res.json({ message: "No places found" });
    }

    return res.json(places);
  } catch (err) {
    next(err);
  }
});

router.get("/filter", async (req, res, next) => {
  try {
    const vibe = (req.query.vibe || "").trim();
    if (!vibe) {
      return res.status(400).json({ message: "vibe is required" });
    }

    const regex = new RegExp(`^${vibe}$`, "i");
    const places = await Place.find({ features: regex })
      .select("name country city location imageUrl rating features description")
      .limit(20);

    if (places.length === 0) {
      return res.json({ message: "No places found for this vibe" });
    }

    return res.json(places);
  } catch (err) {
    next(err);
  }
});

router.get("/recommend", async (req, res, next) => {
  try {
    const placeId = (req.query.placeId || "").trim();
    if (!placeId) {
      return res.status(400).json({ message: "placeId is required" });
    }

    const selected = await Place.findById(placeId);
    if (!selected) {
      return res.status(404).json({ message: "Place not found" });
    }

    const features = selected.features || [];
    if (features.length === 0) {
      return res.json({ message: "No similar places found" });
    }

    const places = await Place.find({
      _id: { $ne: selected._id },
      features: { $in: features },
    })
      .select("name country city location imageUrl rating features description")
      .limit(12);

    if (places.length === 0) {
      return res.json({ message: "No similar places found" });
    }

    return res.json(places);
  } catch (err) {
    next(err);
  }
});

router.post("/seed", async (req, res, next) => {
  try {
    const existing = await Place.countDocuments();
    if (existing > 0) {
      return res.json({ message: "Places already seeded" });
    }

    const created = await Place.insertMany(placesSeed);
    res.status(201).json({ count: created.length });
  } catch (err) {
    next(err);
  }
});

router.post("/upload", upload.single("image"), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Missing image file" });
    }

    if (
      !process.env.CLOUDINARY_NAME ||
      !process.env.CLOUDINARY_API_KEY ||
      !process.env.CLOUDINARY_API_SECRET
    ) {
      return res
        .status(500)
        .json({ message: "Cloudinary credentials are not set" });
    }

    const uploadResult = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: "tourism-places" },
        (error, result) => {
          if (error) return reject(error);
          return resolve(result);
        }
      );
      stream.end(req.file.buffer);
    });

    res.status(201).json({ imageUrl: uploadResult.secure_url });
  } catch (err) {
    console.error("Cloudinary upload failed:", err);
    const status = err?.http_code ? Number(err.http_code) : 500;
    res.status(status).json({ message: err.message || "Upload failed" });
  }
});

router.post("/", async (req, res, next) => {
  try {
    const {
      name,
      country,
      city = "",
      location = "",
      description = "",
      rating = 0,
      features = [],
      imageUrl,
    } = req.body;

    if (!name || !country || !imageUrl) {
      return res
        .status(400)
        .json({ message: "name, country, and imageUrl are required" });
    }

    const place = await Place.create({
      name,
      country,
      city,
      location,
      description,
      rating,
      features,
      imageUrl,
    });

    res.status(201).json({ place });
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const place = await Place.findById(req.params.id);
    if (!place) {
      return res.status(404).json({ message: "Place not found" });
    }
    res.json({ place });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
