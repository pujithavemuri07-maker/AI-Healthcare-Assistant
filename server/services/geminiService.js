const axios = require("axios");
require("dotenv").config({ path: "./server/.env" });

async function generateResponse(prompt) {
    try {
        const response = await axios.post(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
            {
                contents: [
                    {
                        parts: [
                            {
                                text: prompt
                            }
                        ]
                    }
                ]
            }
        );

        return response.data.candidates[0].content.parts[0].text;

    } catch (error) {
        console.error(
            "Gemini Error:",
            error.response?.data || error.message
        );
        throw error;
    }
}

module.exports = { generateResponse };