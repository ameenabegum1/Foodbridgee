
const mongoose = require("mongoose");

const foodDonationSchema = new mongoose.Schema(
  {
    foodName: {
      type: String,
      required: [true, "Food name is required"],
      trim: true
    },

    description: {
      type: String,
      trim: true
    },

    category: {
      type: String,
      enum: ["Cooked Meals", "Bakery", "Fruits", "Vegetables", "Dairy", "Other"],
      required: true
    },

    quantity: {
      type: Number,
      required: true,
      min: [1, "Quantity must be at least 1"]
    },

    unit: {
      type: String,
      enum: ["Meals", "Kg", "Packets"],
      required: true
    },

    expiryDate: {
      type: Date,
      required: true
    },

    pickupAddress: {
      type: String,
      required: true,
      trim: true
    },

    city: {
      type: String,
      required: true,
      trim: true
    },

    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    status: {
      type: String,
      enum: ["available", "reserved", "collected"],
      default: "available"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("FoodDonation", foodDonationSchema);
