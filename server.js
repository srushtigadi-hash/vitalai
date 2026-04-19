import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();
app.use(cors());
app.use(express.json());

const API_KEY = "YOUR_CLAUDE_API_KEY";

app.post("/chat", async (req, res) => {
  try {
    const { messages } = req.body;

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": API_KEY,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json"
      },
      body: JSON.stringify({
        model: "claude-3-haiku-20240307",
        max_tokens: 700,
        system: `You are VitalAI, a medical assistant.`,
        messages
      })
    });

    const data = await response.json();

    res.json({
      reply: data.content?.[0]?.text || "No response"
    });

  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

app.get("/", (req, res) => {
  res.send("<h1>VitalAI Running ✅</h1>");
});

app.listen(5000, () => console.log("🚀 Running on http://localhost:5000"));