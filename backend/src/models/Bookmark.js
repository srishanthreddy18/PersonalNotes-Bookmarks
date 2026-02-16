const mongoose = require("mongoose");

const bookmarkSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      trim: true
    },
    url: {
      type: String,
      required: [true, "URL is required"],
      match: [
        /^(https?:\/\/)[^\s/$.?#].[^\s]*$/,
        "Please enter a valid URL"
      ]
    },
    description: {
      type: String,
      trim: true
    },
    tags: {
      type: [String],
      default: []
    },
    favorite: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Bookmark", bookmarkSchema);
