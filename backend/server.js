const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

// middleware
app.use(cors());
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
app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);
