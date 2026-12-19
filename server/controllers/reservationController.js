
const FoodDonation = require("../models/FoodDonation");
const Reservation = require("../models/Reservation");

const parsePickupDate = (dateString, timezoneOffsetMinutes) => {
  if (
    typeof dateString !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(dateString)
  ) {
    return null;
  }

  const [year, month, day] = dateString.split("-").map(Number);
  const utcMidnight = Date.UTC(year, month - 1, day);
  const parsedDate = new Date(utcMidnight);

  if (
    parsedDate.getUTCFullYear() !== year ||
    parsedDate.getUTCMonth() !== month - 1 ||
    parsedDate.getUTCDate() !== day
  ) {
    return null;
  }

  return new Date(
    utcMidnight + timezoneOffsetMinutes * 60 * 1000
  );
};

const getCalendarDateAtOffset = (date, timezoneOffsetMinutes) => {
  const shifted = new Date(
    date.getTime() - timezoneOffsetMinutes * 60 * 1000
  );
  return shifted.toISOString().slice(0, 10);
};

// RESERVE FOOD
const createReservation = async (req, res) => {
  try {
    const { pickupDate, pickupTimezoneOffsetMinutes } = req.body;
    const timezoneOffsetMinutes =
      pickupTimezoneOffsetMinutes === undefined
        ? 0
        : pickupTimezoneOffsetMinutes;

    if (
      !Number.isInteger(timezoneOffsetMinutes) ||
      timezoneOffsetMinutes < -840 ||
      timezoneOffsetMinutes > 840
    ) {
      return res.status(400).json({
        success: false,
        message: "Pickup timezone offset must be an integer between -840 and 840 minutes"
      });
    }

    const pickupDateInstant = parsePickupDate(
      pickupDate,
      timezoneOffsetMinutes
    );
    if (
      !pickupDateInstant ||
      pickupDate <= getCalendarDateAtOffset(new Date(), timezoneOffsetMinutes)
    ) {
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

    if (
      pickupDate >
      getCalendarDateAtOffset(donation.expiryDate, timezoneOffsetMinutes)
    ) {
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
        pickupDate: pickupDateInstant,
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
