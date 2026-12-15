const express = require("express");
const { chatAboutMovies } = require("../services/movieAIService");

const router = express.Router();

router.post("/chat", async (req, res) => {
    const { messages } = req.body;

    if (!Array.isArray(messages) || messages.length === 0) {
        return res.status(400).json({
            success: false,
            message: "A conversation is required"
        });
    }

    const conversation = messages.slice(-20).map((item) => {
        if (
            !item ||
            !["user", "assistant"].includes(item.role) ||
            typeof item.text !== "string" ||
            !item.text.trim()
        ) {
            return null;
        }

        return {
            role: item.role,
            text: item.text.trim().slice(0, 2000)
        };
    });

    if (
        conversation.includes(null) ||
        conversation[conversation.length - 1].role !== "user"
    ) {
        return res.status(400).json({
            success: false,
            message: "The conversation format is invalid"
        });
    }

    const answer = await chatAboutMovies(conversation);

    res.json({
        success: true,
        data: { answer }
    });
});

module.exports = router;