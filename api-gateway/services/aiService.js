const axios = require("axios");

const baseUrl = process.env.AI_SERVICE_URL || "http://localhost:8000";

async function fetchRecommendations(pref) {
  const response = await axios.get(`${baseUrl}/recommend`, {
    params: { pref },
  });
  return response.data;
}

module.exports = { fetchRecommendations };
