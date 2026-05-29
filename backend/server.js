const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const postRoutes = require("./routes/postRoutes");
const commentRoutes = require("./routes/commentRoutes");

const app = express();


// =======================
// MIDDLEWARE
// =======================
app.use(cors());
app.use(express.json());


// =======================
// ROUTES
// =======================
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/comments", commentRoutes);


// =======================
// TEST ROUTE
// ======================= 
app.get("/test", (req, res) => {
    res.send("SERVER IS WORKING");
});
app.get("/", (req, res) => {
    res.send("Blog Platform API Running");
});


// =======================
// MONGODB CONNECTION
// =======================
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected");
    })
    .catch((err) => {
        console.log("MongoDB Connection Error:", err);
    });


// =======================
// SERVER START
// =======================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});