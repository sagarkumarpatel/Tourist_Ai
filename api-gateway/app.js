const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const recommendRoutes = require("./routes/recommend");

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "api-gateway" });
});

app.use("/api", recommendRoutes);

app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({ message: err.message || "Server error" });
});

app.listen(port, () => {
  console.log(`API Gateway listening on port ${port}`);
});
