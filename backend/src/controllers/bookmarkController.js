const Bookmark = require("../models/Bookmark");
const axios = require("axios");
const mongoose = require("mongoose");

// Utility: validate URL
const isValidUrl = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

// BONUS: Auto-fetch title from URL
const fetchTitleFromUrl = async (url) => {
  try {
    const response = await axios.get(url, {
      timeout: 5000,
      headers: { "User-Agent": "Mozilla/5.0" },
    });

    const match = response.data.match(/<title>(.*?)<\/title>/i);
    return match ? match[1].trim() : "";
  } catch (err) {
    return "";
  }
};

// CREATE BOOKMARK
exports.createBookmark = async (req, res) => {
  try {
    let { title, url, description, tags } = req.body;

    if (!url) {
      return res.status(400).json({ message: "URL is required" });
    }

    if (!isValidUrl(url)) {
      return res.status(400).json({ message: "Invalid URL format" });
    }

    // Normalize tags
    tags = Array.isArray(tags) ? tags : [];

    // Auto fetch title if not provided
    if (!title || title.trim() === "") {
      title = await fetchTitleFromUrl(url);
    }

    const bookmark = await Bookmark.create({
      title,
      url,
      description,
      tags,
    });

    res.status(201).json(bookmark);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL BOOKMARKS (search + filter)
exports.getBookmarks = async (req, res) => {
  try {
    const { q, tags } = req.query;
    let filter = {};

    if (q) {
      filter.$or = [
        { title: { $regex: q, $options: "i" } },
        { description: { $regex: q, $options: "i" } },
        { url: { $regex: q, $options: "i" } },
      ];
    }

    if (tags) {
      filter.tags = { $in: tags.split(",") };
    }

    const bookmarks = await Bookmark.find(filter).sort({ createdAt: -1 });
    res.json(bookmarks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET BOOKMARK BY ID
exports.getBookmarkById = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid bookmark ID" });
    }

    const bookmark = await Bookmark.findById(req.params.id);

    if (!bookmark) {
      return res.status(404).json({ message: "Bookmark not found" });
    }

    res.json(bookmark);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE BOOKMARK
exports.updateBookmark = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid bookmark ID" });
    }

    const updated = await Bookmark.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Bookmark not found" });
    }

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE BOOKMARK
exports.deleteBookmark = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid bookmark ID" });
    }

    const deleted = await Bookmark.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Bookmark not found" });
    }

    res.json({ message: "Bookmark deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
