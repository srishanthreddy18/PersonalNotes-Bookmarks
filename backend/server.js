const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

// middleware
app.use(cors({
  origin: [
    "https://personal-notes-bookmarks-k86p-ezya55tsx.vercel.app",
    "http://localhost:3000",
    "https://personalnotes-bookmarks.onrender.com"
  ],
  credentials: true
}));
app.use(express.json());

// routes
const noteRoutes = require("./src/routes/noteRoutes");
const bookmarkRoutes = require("./src/routes/bookmarkRoutes");

app.use("/api/notes", noteRoutes);
app.use("/api/bookmarks", bookmarkRoutes);

// test route
app.get("/", (req, res) => {
  res.send("API is running");
});

// db connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () =>
  console.log(`Server running on port ${PORT}`)
);