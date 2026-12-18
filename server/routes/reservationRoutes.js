
const express = require("express");
const router = express.Router();

const {
  createReservation,
  getMyReservations,
  collectReservation
} = require("../controllers/reservationController");

const { protect, authorize } = require("../middleware/authMiddleware");

// NGO reserves food
router.post(
  "/:donationId",
  protect,
  authorize("ngo"),
  createReservation
);

// NGO views its reservations
router.get(
  "/my",
  protect,
  authorize("ngo"),
  getMyReservations
);

// NGO marks reservation as collected
router.patch(
  "/:id/collect",
  protect,
  authorize("ngo"),
  collectReservation
);

module.exports = router;
