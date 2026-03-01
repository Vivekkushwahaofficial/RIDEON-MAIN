// backend/models/bikeModel.js
const mongoose = require("mongoose");

const bikeSchema = new mongoose.Schema(
  {
    name: { 
      type: String, 
      required: true 
    },

    pricePerDay: { 
      type: Number, 
      required: true 
    },

    image: { 
      type: String 
    },

    location: { 
      type: String, 
      required: true 
    },

    owner: { 
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    available: { 
      type: Boolean, 
      default: true 
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Bike", bikeSchema);