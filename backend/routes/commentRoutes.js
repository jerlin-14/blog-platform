const express = require("express");
const router = express.Router();
const Comment = require("../models/comment");

// =======================
// ADD COMMENT
// =======================
router.post("/add", async (req, res) => {
    try {
        const { text, postId, author } = req.body;

        if (!text || !postId) {
            return res.status(400).json({
                message: "Text and postId are required"
            });
        }

        const newComment = new Comment({
            text,
            postId,
            author
        });

        await newComment.save();

        res.status(201).json({
            message: "Comment added successfully",
            comment: newComment
        });

    } catch (error) {
        console.log("COMMENT ERROR:", error);
        res.status(500).json({
            message: "Server Error"
        });
    }
});


// =======================
// GET ALL COMMENTS
// =======================
router.get("/", async (req, res) => {
    try {
        const comments = await Comment.find();
        res.status(200).json(comments);

    } catch (error) {
        console.log("FETCH COMMENT ERROR:", error);
        res.status(500).json({
            message: "Server Error"
        });
    }
});

module.exports = router;