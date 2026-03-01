const express = require("express");
const router = express.Router();

const {
  getBikes,
  getBikeById,
  createBike,
} = require("../controllers/bikeController");

const authMiddleware = require("../middleware/authMiddleware");

// Public routes
router.get("/", getBikes);
router.get("/:id", getBikeById);

// Protected route
router.post("/", authMiddleware, createBike);

module.exports = router;