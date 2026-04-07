const axios = require("axios");

const baseUrl = process.env.PLACE_SERVICE_URL || "http://localhost:7000";

async function fetchPlaces() {
  const response = await axios.get(`${baseUrl}/places`);
  return response.data;
}

async function fetchSimilarPlaces(placeId) {
  const response = await axios.get(`${baseUrl}/places/recommend`, {
    params: { placeId },
  });
  return response.data;
}

module.exports = { fetchPlaces, fetchSimilarPlaces };
