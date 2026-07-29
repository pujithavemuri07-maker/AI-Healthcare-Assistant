const OpenAI = require("openai");
require("dotenv").config({ path: "./server/.env" });

const openai = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

module.exports = openai;