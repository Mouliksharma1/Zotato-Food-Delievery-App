const dotenv = require("dotenv");
dotenv.config();

if (!process.env.PORT) {
  console.error("Error: PORT environment variable is not set.");
  process.exit(1);
}

if (!process.env.MONGO_URI) {
  console.error("Error: MONGO_URI environment variable is not set.");
  process.exit(1);
}
if (!process.env.JWT_SECRET) {
  console.error("Error: JWT_SECRET environment variable is not set.");
  process.exit(1);
}
if (!process.env.EMAIL_USER) {
  console.error("Error: EMAIL_USER environment variable is not set.");
  process.exit(1);
}
if (!process.env.CLIENT_ID) {
  console.error("Error: CLIENT_ID environment variable is not set.");
  process.exit(1);
}
if (!process.env.CLIENT_SECRET) {
  console.error("Error: CLIENT_SECRET environment variable is not set.");
  process.exit(1);
}
if (!process.env.REFRESH_TOKEN) {
  console.error("Error: REFRESH_TOKEN environment variable is not set.");
  process.exit(1);
}
if (!process.env.ACCESS_TOKEN) {
  console.error("Error: ACCESS_TOKEN environment variable is not set.");
  process.exit(1);
}
if (!process.env.IMAGEKIT_PRIVATE_KEY) {
  console.error("Error: IMAGEKIT_PRIVATE_KEY environment variable is not set.");
  process.exit(1);
}
if (!process.env.IMAGEKIT_PUBLIC_KEY) {
  console.error("Error: IMAGEKIT_PUBLIC_KEY environment variable is not set.");
  process.exit(1);
}
if (!process.env.IMAGEKIT_URL_ENDPOINT) {
  console.error(
    "Error: IMAGEKIT_URL_ENDPOINT environment variable is not set.",
  );
  process.exit(1);
}

const config = {
  PORT: process.env.PORT,
  MONGO_URI: process.env.MONGO_URI,
  JWT_SECRET: process.env.JWT_SECRET,
  EMAIL_USER: process.env.EMAIL_USER,
  CLIENT_ID: process.env.CLIENT_ID,
  CLIENT_SECRET: process.env.CLIENT_SECRET,
  REFRESH_TOKEN: process.env.REFRESH_TOKEN,
  ACCESS_TOKEN: process.env.ACCESS_TOKEN,
  IMAGEKIT_PRIVATE_KEY: process.env.IMAGEKIT_PRIVATE_KEY,
  IMAGEKIT_PUBLIC_KEY: process.env.IMAGEKIT_PUBLIC_KEY,
  IMAGEKIT_URL_ENDPOINT: process.env.IMAGEKIT_URL_ENDPOINT,
  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
  SESSION_SECRET: process.env.SESSION_SECRET,
};

module.exports = config;
