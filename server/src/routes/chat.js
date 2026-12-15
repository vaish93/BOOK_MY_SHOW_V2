const express = require("express");
const { chatAboutMovies } = require("../services/movieAIService");

const router = express.Router();

router.post("/chat", async (req, res) => {
    const { message } = req.body;

    if (typeof message !== "string" || !message.trim()) {
        return res.status(400).json({
            success: false,
            message: "A message is required"
        });
    }

    const answer = await chatAboutMovies(message.trim());

    res.json({
        success: true,
        data: { answer }
    });
});

module.exports = router;