const express = require("express");
const { fetchRecommendations } = require("../services/aiService");
const { fetchPlaces, fetchSimilarPlaces } = require("../services/placeService");

const router = express.Router();

router.get("/recommend", async (req, res, next) => {
  try {
    const placeId = req.query.placeId || "";
    if (placeId) {
      const data = await fetchSimilarPlaces(placeId);
      return res.json(data);
    }

    const pref = req.query.pref || "";
    const [aiResult, placeResult] = await Promise.all([
      fetchRecommendations(pref),
      fetchPlaces(),
    ]);

    res.json({
      pref,
      recommendations: aiResult.recommendations || [],
      places: placeResult.places || [],
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
