
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const { detectAgent } = require("./agents/agentRouter");
const {
  generateAIResponse
} = require("./services/ollamaService");

const app = express();

const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/", (req, res) => {
  res.json({
    name: "Avishek AI",
    status: "running",
    message: "Your personal AI platform is online."
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "healthy",
    platform: "Avishek AI"
  });
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message, mode = "auto" } = req.body;

    if (
      typeof message !== "string" ||
      !message.trim()
    ) {
      return res.status(400).json({
        error: "Please enter a valid message."
      });
    }

    const agent = detectAgent(message, mode);

    console.log("User:", message);
    console.log("Selected agent:", agent.name);

    const reply = await generateAIResponse(
      message.trim(),
      agent
    );

    return res.json({
      reply,
      agent: agent.name,
      mode: agent.id
    });

  } catch (error) {
    console.error("AI Error:", error.message);

    return res.status(500).json({
      error:
        "AI response failed. Check whether Ollama is running."
    });
  }
});

app.listen(PORT, () => {
  console.log(`Avishek AI backend running on port ${PORT}`);
});
