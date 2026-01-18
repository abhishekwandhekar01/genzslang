const express = require("express");
const router = express.Router();
const {
  getSlangs,
  addSlang,
  likeSlang,
  deleteSlang,
} = require("../controllers/slangController");

router.get("/", getSlangs);
router.post("/", addSlang);
router.put("/:id/like", likeSlang);
router.delete("/:id", deleteSlang);

module.exports = router;
