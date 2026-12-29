const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 10000;

app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.static(__dirname));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "Begal is running"
  });
});

app.get("/status", (req, res) => {
  res.json({
    success: true,
    aiConfigured: Boolean(process.env.AI_API_KEY)
  });
});

app.post("/chat", async (req, res) => {
  try {
    const apiKey = process.env.AI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        success: false,
        error: "کلید هوش مصنوعی تنظیم نشده است."
      });
    }

    const messages = req.body?.messages;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        success: false,
        error: "پیام معتبر نیست."
      });
    }

    const response = await fetch(
      "https://1xai.ir/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages,
          temperature: 0.7
        }),
        signal: AbortSignal.timeout(60000)
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("AI API Error:", response.status, data);

      return res.status(502).json({
        success: false,
        error: "سرویس هوش مصنوعی پاسخ نداد."
      });
    }

    const answer = data?.choices?.[0]?.message?.content;

    if (!answer) {
      return res.status(502).json({
        success: false,
        error: "پاسخ هوش مصنوعی خالی است."
      });
    }

    return res.json(data);

  } catch (error) {
    console.error("Chat Error:", error);

    return res.status(500).json({
      success: false,
      error: "خطا در ارتباط با سرویس هوش مصنوعی."
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("Begal server running on port " + PORT);
});
