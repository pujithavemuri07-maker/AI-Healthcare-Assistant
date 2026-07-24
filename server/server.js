const axios = require("axios");
const express = require("express");
const cors = require("cors");
require("dotenv").config({ path: "./server/.env" });
const ai = require("./config/gemini");

const app = express();

app.use(cors());
app.use(express.json());

/* ==========================
   AI CHAT
========================== */

app.post("/chat", async (req, res) => {
    try {
        const { message } = req.body;

        const response = await axios.post(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
            {
                contents: [
                    {
                        parts: [
                            {
                                text: `You are an AI Healthcare Assistant.

Give general health information only.

Do not diagnose diseases or replace a doctor.

User:
${message}

Assistant:`
                            }
                        ]
                    }
                ]
            }
        );

        res.json({
            reply: response.data.candidates[0].content.parts[0].text
        });

    } catch (error) {
        console.error(error.response?.data || error.message);

        res.status(500).json({
            reply: "Unable to connect to Gemini."
        });
    }
});


/* ==========================
   SYMPTOM CHECKER
========================== */

app.post("/symptom", async (req, res) => {

    try {

        const { symptoms } = req.body;

        const response = await fetch("http://127.0.0.1:11434/api/generate", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                model: "llama3.2",

                prompt: `
You are a professional AI Healthcare Assistant.

The user reports these symptoms:

${symptoms}

Give general health guidance only.

Respond in this format:

🩺 Possible Causes:
- ...

💡 Home Care Tips:
- ...

👨‍⚕️ When to See a Doctor:
- ...

⚠️ Disclaimer:
This information is for educational purposes only and is not a medical diagnosis.
`,

                stream: false

            })

        });

        const data = await response.json();

        res.json({
            reply: data.response
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            reply: "Unable to analyze symptoms."
        });

    }

});


/* ==========================
   MEDICINE GUIDE
========================== */

app.post("/medicine", async (req, res) => {

    try {

        const { medicine } = req.body;

        const response = await fetch("http://127.0.0.1:11434/api/generate", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                model: "llama3.2",

                prompt: `
You are an AI Medicine Assistant.

The user wants information about:

${medicine}

Respond in this format:

💊 Medicine:
...

✅ Common Uses:
- ...

⚠️ Common Side Effects:
- ...

🚫 Precautions:
- ...

👨‍⚕️ When to Consult a Doctor:
- ...

⚠️ Disclaimer:
This information is for educational purposes only and should not replace professional medical advice.
`,

                stream: false

            })

        });

        const data = await response.json();

        res.json({
            reply: data.response
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            reply: "Unable to get medicine information."
        });

    }

});


/* ==========================
   SERVER
========================== */

const PORT = 5000;

app.listen(PORT, () => {

    console.log(`✅ Server running on http://localhost:${PORT}`);

});