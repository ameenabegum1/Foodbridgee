
const FoodDonation = require("../models/FoodDonation");
const Reservation = require("../models/Reservation");

// RESERVE FOOD
const createReservation = async (req, res) => {
  try {
    const { pickupDate } = req.body;

    if (!pickupDate || new Date(pickupDate) <= new Date()) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid future pickup date"
      });
    }

    // Atomically reserve only an available donation.
    // This prevents two NGOs from reserving it simultaneously.
    const donation = await FoodDonation.findOneAndUpdate(
      {
        _id: req.params.donationId,
        status: "available",
        expiryDate: { $gt: new Date() }
      },
      { status: "reserved" },
      { new: true }
    );

    if (!donation) {
      return res.status(409).json({
        success: false,
        message: "Donation is unavailable or already reserved"
      });
    }

    if (new Date(pickupDate) > donation.expiryDate) {
      await FoodDonation.findByIdAndUpdate(donation._id, {
        status: "available"
      });

      return res.status(400).json({
        success: false,
        message: "Pickup must be before the food expiry date"
      });
    }

    try {
      const reservation = await Reservation.create({
        donation: donation._id,
        ngo: req.user.id,
        quantity: donation.quantity,
        pickupDate,
        status: "confirmed"
      });

      return res.status(201).json({
        success: true,
        message: "Food reserved successfully",
        reservation
      });

    } catch (error) {
      // Restore availability if reservation creation fails.
      await FoodDonation.findOneAndUpdate(
        { _id: donation._id, status: "reserved" },
        { status: "available" }
      );

      throw error;
    }

  } catch (error) {
    console.error("Reservation error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Could not create reservation"
    });
  }
};

// GET NGO RESERVATIONS
const getMyReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find({
      ngo: req.user.id
    })
      .populate("donation")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: reservations.length,
      reservations
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Could not fetch reservations"
    });
  }
};

// MARK FOOD AS COLLECTED
const collectReservation = async (req, res) => {
  try {
    const reservation = await Reservation.findOneAndUpdate(
      {
        _id: req.params.id,
        ngo: req.user.id,
        status: "confirmed"
      },
      { status: "collected" },
      { new: true }
    );

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: "Reservation not found or already completed"
      });
    }

    await FoodDonation.findByIdAndUpdate(
      reservation.donation,
      { status: "collected" }
    );

    res.status(200).json({
      success: true,
      message: "Food marked as collected",
      reservation
    });

  } catch (error) {
    console.error("Collection error:", error.message);

    res.status(500).json({
      success: false,
      message: "Could not update collection status"
    });
  }
};

module.exports = {
  createReservation,
  getMyReservations,
  collectReservation
};
