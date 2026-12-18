
const express = require("express");
const router = express.Router();

const {
  createDonation,
  getAvailableDonations,
  getMyDonations,
  updateDonation,
  deleteDonation
} = require("../controllers/donationController");

const { protect, authorize } = require("../middleware/authMiddleware");

// NGOs can browse available food
router.get(
  "/available",
  protect,
  authorize("ngo"),
  getAvailableDonations
);

// Restaurants can view their donations
router.get(
  "/my",
  protect,
  authorize("restaurant"),
  getMyDonations
);

// Restaurants can create donations
router.post(
  "/",
  protect,
  authorize("restaurant"),
  createDonation
);

// Restaurants can update their own available donations
router.put(
  "/:id",
  protect,
  authorize("restaurant"),
  updateDonation
);

// Restaurants can delete their own available donations
router.delete(
  "/:id",
  protect,
  authorize("restaurant"),
  deleteDonation
);

module.exports = router;
