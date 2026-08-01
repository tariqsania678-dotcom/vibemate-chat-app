require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const OpenAI = require("openai");
const Message = require("./models/Message");

const app = express();

const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Error:", err.message));

const client = new OpenAI({
  apiKey: process.env.CEREBRAS_API_KEY,
  baseURL: process.env.CEREBRAS_BASE_URL,
});

app.get("/", (req, res) => {
  res.json({
    message: "AI Chat Server is running!",
  });
});

app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    const response = await client.chat.completions.create({
      model: "gpt-oss-120b",
      messages: [
        {
          role: "user",
          content: message,
        },
      ],
    });

    const aiReply = response.choices[0].message.content;

    // Save chat to MongoDB
    await Message.create({
      userMessage: message,
      aiReply: aiReply,
    });

    res.json({
      reply: aiReply,
    });
  } catch (error) {
    console.log(error.message);

    res.status(500).json({
      error: "AI services unavailable",
    });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});