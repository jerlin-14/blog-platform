console.log("THIS FILE IS ACTIVE");
const express = require("express");
const router = express.Router();

console.log("POST ROUTES LOADED");

// TEST GET ROUTE
router.get("/", (req, res) => {
    res.json({ message: "GET /api/posts working" });
});

// TEST POST ROUTE
router.post("/create", (req, res) => {
    res.json({ message: "POST working" });
});

module.exports = router;