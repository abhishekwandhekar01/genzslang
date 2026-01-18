const mongoose = require("mongoose");

const slangSchema = new mongoose.Schema({
  word: {
    type: String,
    required: true,
    trim: true,
  },
  meaning: {
    type: String,
    required: true,
  },
  example: {
    type: String,
    required: true,
  },
  likes: {
    type: Number,
    default: 0,
  },
  category: {
    type: String,
    enum: ["VIBES", "SOCIAL", "EMOTIONS", "INTERNET", "OTHER"],
    default: "VIBES",
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Slang", slangSchema);
