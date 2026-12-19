
const FoodDonation = require("../models/FoodDonation");

// CREATE FOOD DONATION
const createDonation = async (req, res) => {
  try {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid donation request body"
      });
    }

    const {
      foodName,
      description,
      category,
      quantity,
      unit,
      expiryDate,
      pickupAddress,
      city
    } = req.body;

    if (
      !foodName ||
      !category ||
      !quantity ||
      !unit ||
      !expiryDate ||
      !pickupAddress ||
      !city
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields"
      });
    }

    if (!Number.isFinite(Number(quantity)) || Number(quantity) < 1) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be at least 1"
      });
    }

    if (new Date(expiryDate) <= new Date()) {
      return res.status(400).json({
        success: false,
        message: "Expiry date must be in the future"
      });
    }

    const donation = await FoodDonation.create({
      foodName,
      description,
      category,
      quantity,
      unit,
      expiryDate,
      pickupAddress,
      city,
      restaurant: req.user.id
    });

    res.status(201).json({
      success: true,
      message: "Food donation created successfully",
      donation
    });

  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Donation data is invalid"
      });
    }
    console.error("Create donation error:", error.name || "UnknownError");
    res.status(500).json({
      success: false,
      message: "Could not create donation"
    });
  }
};

// GET ALL AVAILABLE DONATIONS FOR NGOs
const getAvailableDonations = async (req, res) => {
  try {
    const donations = await FoodDonation.find({
      status: "available",
      expiryDate: { $gt: new Date() }
    })
      .populate("restaurant", "name phone address")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: donations.length,
      donations
    });

  } catch (error) {
    console.error("Fetch donations error:", error.message);
    res.status(500).json({
      success: false,
      message: "Could not fetch donations"
    });
  }
};

// GET DONATIONS CREATED BY LOGGED-IN RESTAURANT
const getMyDonations = async (req, res) => {
  try {
    const donations = await FoodDonation.find({
      restaurant: req.user.id
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: donations.length,
      donations
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Could not fetch your donations"
    });
  }
};

// UPDATE DONATION
const updateDonation = async (req, res) => {
  try {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid donation update"
      });
    }

    const allowedFields = [
      "foodName",
      "description",
      "category",
      "quantity",
      "unit",
      "expiryDate",
      "pickupAddress",
      "city"
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided"
      });
    }

    if (
      updates.quantity !== undefined &&
      (!Number.isFinite(Number(updates.quantity)) ||
        Number(updates.quantity) < 1)
    ) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be at least 1"
      });
    }

    if (
      updates.expiryDate !== undefined &&
      new Date(updates.expiryDate) <= new Date()
    ) {
      return res.status(400).json({
        success: false,
        message: "Expiry date must be in the future"
      });
    }

    const donation = await FoodDonation.findOneAndUpdate(
      {
        _id: req.params.id,
        restaurant: req.user.id,
        status: "available"
      },
      updates,
      {
        new: true,
        runValidators: true
      }
    );

    if (!donation) {
      return res.status(404).json({
        success: false,
        message: "Donation not found or cannot be updated"
      });
    }

    res.status(200).json({
      success: true,
      message: "Donation updated successfully",
      donation
    });

  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Donation data is invalid"
      });
    }
    console.error("Update donation error:", error.name || "UnknownError");
    res.status(500).json({
      success: false,
      message: "Could not update donation"
    });
  }
};

// DELETE DONATION
const deleteDonation = async (req, res) => {
  try {
    const donation = await FoodDonation.findOneAndDelete({
      _id: req.params.id,
      restaurant: req.user.id,
      status: "available"
    });

    if (!donation) {
      return res.status(404).json({
        success: false,
        message: "Donation not found or cannot be deleted"
      });
    }

    res.status(200).json({
      success: true,
      message: "Donation deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Could not delete donation"
    });
  }
};

module.exports = {
  createDonation,
  getAvailableDonations,
  getMyDonations,
  updateDonation,
  deleteDonation
};
