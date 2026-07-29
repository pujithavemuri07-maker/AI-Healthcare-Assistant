const axios = require("axios");
const supabase = require("./config/supabase");
const express = require("express");
const cors = require("cors");
require("dotenv").config({ path: "./server/.env" });

const app = express();

app.use(cors());
app.use(express.json());

/* ==========================
   AI CHAT
========================== */

app.post("/chat", async (req, res) => {

    try {

        const { message } = req.body;

        const response = await fetch("http://127.0.0.1:11434/api/generate", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                model: "llama3.2",

                prompt: `
You are an AI Healthcare Assistant.

Give only general health information.

Never diagnose diseases.

Recommend consulting a doctor for serious symptoms.

User:
${message}

Assistant:
`,

                stream: false

            })

        });

        const data = await response.json();

        console.log("Ollama Response:", data);

        const aiReply = data.response;

        // Save chat history in Supabase
        try {

            const { error } = await supabase
                .from("chat_history")
                .insert([
                    {
                        user_message: message,
                        ai_reply: aiReply
                    }
                ]);

            if (error) {
                console.log("Supabase Error:", error);
            }

        } catch (err) {

            console.log("Supabase Exception:", err);

        }

        // Send response back to frontend
        res.json({
            reply: aiReply
        });

    } catch (error) {

        console.error("Chat Error:", error);

        res.status(500).json({
            reply: "Unable to connect to Ollama."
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
app.get("/test-supabase", async (req, res) => {

    const { data, error } = await supabase
        .from("users")
        .insert([
            {
                name: "Pujitha",
                email: "pujitha@gmail.com"
            }
        ])
        .select();

    if (error) return res.json(error);

    res.json(data);

});
app.get("/history", async (req, res) => {

    const { data, error } = await supabase
        .from("chat_history")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) {
        return res.status(500).json(error);
    }

    res.json(data);

});
const PORT = 5000;

app.listen(PORT, () => {

    console.log(`✅ Server running on http://localhost:${PORT}`);

});