const Slang = require("../models/Slang");

// @desc    Get all slangs
// @route   GET /api/slang
exports.getSlangs = async (req, res) => {
  try {
    const slangs = await Slang.find().sort({ createdAt: -1 });
    res.status(200).json(slangs);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Add new slang
// @route   POST /api/slang
exports.addSlang = async (req, res) => {
  try {
    const { word, meaning, example, category } = req.body;

    if (!word || !meaning || !example) {
      return res.status(400).json({ message: "All fields required" });
    }

    const slang = await Slang.create({
      word,
      meaning,
      example,
      category: category || "VIBES",
    });

    // 👇 THIS WAS MISSING
    res.status(201).json(slang);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Like a slang
// @route   PUT /api/slang/:id/like
exports.likeSlang = async (req, res) => {
  try {
    const slang = await Slang.findById(req.params.id);

    if (!slang) {
      return res.status(404).json({ message: "Slang not found" });
    }

    slang.likes += 1;
    await slang.save();

    res.status(200).json(slang);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Delete slang
// @route   DELETE /api/slang/:id
exports.deleteSlang = async (req, res) => {
  try {
    const slang = await Slang.findById(req.params.id);

    if (!slang) {
      return res.status(404).json({ message: "Slang not found" });
    }

    await slang.deleteOne();
    res.status(200).json({ message: "Slang deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
