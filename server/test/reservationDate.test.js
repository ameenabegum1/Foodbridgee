const test = require("node:test");
const assert = require("node:assert/strict");

const FoodDonation = require("../models/FoodDonation");
const Reservation = require("../models/Reservation");
const { createReservation } = require("../controllers/reservationController");

const donationId = "333333333333333333333333";
const ngoId = "222222222222222222222222";

const mockResponse = () => ({
  statusCode: 200,
  body: null,
  status(code) {
    this.statusCode = code;
    return this;
  },
  json(body) {
    this.body = body;
    return this;
  }
});

const calendarDateAtOffset = (instant, offsetMinutes) => {
  const shifted = new Date(instant - offsetMinutes * 60 * 1000);
  return shifted.toISOString().slice(0, 10);
};

const nextDate = (dateString) => {
  const [year, month, day] = dateString.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString().slice(0, 10);
};

const pickupInstant = (dateString, offsetMinutes) => {
  const [year, month, day] = dateString.split("-").map(Number);
  return new Date(
    Date.UTC(year, month - 1, day) + offsetMinutes * 60 * 1000
  );
};

const runReservation = async ({
  pickupDate,
  offset,
  omitOffset = false,
  expiryDate
}) => {
  const originalFindOneAndUpdate = FoodDonation.findOneAndUpdate;
  const originalCreate = Reservation.create;
  const updates = [];
  let reservationInput;

  FoodDonation.findOneAndUpdate = async (filter, update) => {
    updates.push({ filter, update });
    if (update.status === "reserved") {
      return {
        _id: donationId,
        quantity: 5,
        expiryDate
      };
    }
    return { _id: donationId, status: update.status };
  };
  Reservation.create = async (input) => {
    reservationInput = input;
    return { _id: "555555555555555555555555", ...input };
  };

  const body = { pickupDate };
  if (!omitOffset) body.pickupTimezoneOffsetMinutes = offset;
  const res = mockResponse();

  try {
    await createReservation(
      { params: { donationId }, body, user: { id: ngoId } },
      res
    );
    return { res, updates, reservationInput };
  } finally {
    FoodDonation.findOneAndUpdate = originalFindOneAndUpdate;
    Reservation.create = originalCreate;
  }
};

test("reservation date conversion follows UTC-minus-local timezone offsets", async () => {
  for (const offset of [0, 330, -300]) {
    const tomorrow = nextDate(calendarDateAtOffset(Date.now(), offset));
    const startsAtLocalMidnight = pickupInstant(tomorrow, offset);
    const expiryDate = new Date(startsAtLocalMidnight.getTime() + 23 * 60 * 60 * 1000);
    const { res, reservationInput } = await runReservation({
      pickupDate: tomorrow,
      offset,
      expiryDate
    });

    assert.equal(res.statusCode, 201);
    assert.equal(
      reservationInput.pickupDate.getTime(),
      startsAtLocalMidnight.getTime()
    );
  }
});

test("legacy reservation requests without an offset retain UTC interpretation", async () => {
  const tomorrow = nextDate(calendarDateAtOffset(Date.now(), 0));
  const expected = pickupInstant(tomorrow, 0);
  const { res, reservationInput } = await runReservation({
    pickupDate: tomorrow,
    omitOffset: true,
    expiryDate: new Date(expected.getTime() + 23 * 60 * 60 * 1000)
  });

  assert.equal(res.statusCode, 201);
  assert.equal(reservationInput.pickupDate.getTime(), expected.getTime());
});

test("reservation rejects invalid, non-future calendar dates and invalid offsets before claiming", async () => {
  const offset = 330;
  const today = calendarDateAtOffset(Date.now(), offset);
  const cases = [
    { pickupDate: today, offset },
    { pickupDate: "2025-02-30", offset },
    { pickupDate: "2025-02-01T00:00:00Z", offset },
    { pickupDate: nextDate(today), offset: 841 },
    { pickupDate: nextDate(today), offset: -841 },
    { pickupDate: nextDate(today), offset: 1.5 },
    { pickupDate: nextDate(today), offset: "330" }
  ];

  for (const item of cases) {
    const originalFindOneAndUpdate = FoodDonation.findOneAndUpdate;
    let updateAttempted = false;
    FoodDonation.findOneAndUpdate = async () => {
      updateAttempted = true;
      return null;
    };
    const res = mockResponse();
    try {
      await createReservation(
        {
          params: { donationId },
          body: {
            pickupDate: item.pickupDate,
            pickupTimezoneOffsetMinutes: item.offset
          },
          user: { id: ngoId }
        },
        res
      );
    } finally {
      FoodDonation.findOneAndUpdate = originalFindOneAndUpdate;
    }

    assert.equal(res.statusCode, 400, JSON.stringify(item));
    assert.equal(updateAttempted, false, JSON.stringify(item));
  }
});

test("pickup after the expiry calendar day restores the donation and creates no reservation", async () => {
  const offset = -300;
  const tomorrow = nextDate(calendarDateAtOffset(Date.now(), offset));
  const dayAfter = nextDate(tomorrow);
  const expiryDate = new Date(pickupInstant(tomorrow, offset).getTime() + 12 * 60 * 60 * 1000);
  const { res, updates, reservationInput } = await runReservation({
    pickupDate: dayAfter,
    offset,
    expiryDate
  });

  assert.equal(res.statusCode, 400);
  assert.equal(updates.length, 2);
  assert.equal(updates[0].update.status, "reserved");
  assert.equal(updates[1].update.status, "available");
  assert.equal(reservationInput, undefined);
});
