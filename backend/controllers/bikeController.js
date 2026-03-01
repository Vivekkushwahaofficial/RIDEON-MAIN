// backend/controllers/bikeController.js

const Bike = require("../models/bikeModel");
const Booking = require("../models/bookingModel");
const recommendBikes = require("../utils/recommendationEngine");

// ======================================================
// 1️⃣ Get All Bikes (With AI Recommendation)
// ======================================================
const getBikes = async (req, res) => {
  try {
    const allBikes = await Bike.find({});

    if (req.user && req.user._id) {
      const userHistory = await Booking.find({
        user: req.user._id,
      }).populate("bikeId");

      const sortedBikes = recommendBikes(userHistory, allBikes);
      return res.json(sortedBikes);
    }

    res.json(allBikes);
  } catch (error) {
    console.error("Error fetching bikes:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// ======================================================
// 2️⃣ Get Single Bike
// ======================================================
const getBikeById = async (req, res) => {
  try {
    const bike = await Bike.findById(req.params.id);

    if (!bike) {
      return res.status(404).json({ message: "Bike not found" });
    }

    res.json(bike);
  } catch (error) {
    console.error("Error fetching single bike:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// ======================================================
// 3️⃣ Create Bike
// ======================================================
const createBike = async (req, res) => {
  try {
    const { name, pricePerDay, image, location } = req.body;

    if (!name || !pricePerDay || !location) {
      return res.status(400).json({ message: "All required fields missing" });
    }

    if (!req.user || !req.user._id) {
      return res.status(401).json({ message: "Not authorized" });
    }

    const bike = await Bike.create({
      name,
      pricePerDay,
      image,
      location,
      owner: req.user._id,
      available: true,
    });

    res.status(201).json({
      message: "Bike added successfully",
      bike,
    });
  } catch (error) {
    console.error("Error creating bike:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = {
  getBikes,
  getBikeById,
  createBike,
};