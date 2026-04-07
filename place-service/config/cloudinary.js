const path = require("path");
const dotenv = require("dotenv");
const cloudinary = require("cloudinary").v2;

dotenv.config({ path: path.join(__dirname, "..", ".env") });

const cloudName = process.env.CLOUDINARY_NAME?.trim();
const apiKey = process.env.CLOUDINARY_API_KEY?.trim();
const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim();

cloudinary.config({
  cloud_name: cloudName,
  api_key: apiKey,
  api_secret: apiSecret,
  secure: true,
});

console.log("Cloudinary config:", {
  name: Boolean(cloudName),
  keyLength: apiKey ? apiKey.length : 0,
  secretLength: apiSecret ? apiSecret.length : 0,
});

module.exports = cloudinary;
