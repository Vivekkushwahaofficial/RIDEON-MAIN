// backend/routes/bikeRoutes.js

const Bike = require("../models/bikeModel");
const express = require('express');
const router = express.Router();

const {
  getBikes,
  getBikeById,
  createBike
} = require('../controllers/bikeController').default;

const authMiddleware = require('../middleware/authMiddleware');

// Public routes
router.get('/', getBikes);
router.get('/:id', getBikeById);

// Protected route
router.post('/', authMiddleware, createBike);

module.exports = router;

// Book a bike
router.put("/:id/book", authMiddleware, async (req, res) => {
  try {
    const bike = await Bike.findById(req.params.id);

    if (!bike) {
      return res.status(404).json({ message: "Bike not found" });
    }

    bike.available = false;
    await bike.save();

    res.json({ message: "Bike booked successfully" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
});

// Cancel booking
router.put("/:id/cancel", authMiddleware, async (req, res) => {
  try {
    const bike = await Bike.findById(req.params.id);

    if (!bike) {
      return res.status(404).json({ message: "Bike not found" });
    }

    bike.available = true;
    await bike.save();

    res.json({ message: "Booking cancelled successfully" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
});