const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const app = require("../app");
const User = require("../models/User");
const FoodDonation = require("../models/FoodDonation");
const Reservation = require("../models/Reservation");

const restaurantId = "111111111111111111111111";
const ngoId = "222222222222222222222222";
const donationId = "333333333333333333333333";
const reservationId = "444444444444444444444444";

const donation = {
  _id: donationId,
  foodName: "Vegetable meals",
  category: "Cooked Meals",
  quantity: 12,
  unit: "Meals",
  expiryDate: new Date("2100-01-01T00:00:00.000Z"),
  pickupAddress: "1 Community Road",
  city: "Sample City",
  restaurant: restaurantId,
  status: "available"
};

const mockQuery = (result) => ({
  populate() {
    return this;
  },
  sort() {
    return Promise.resolve(result);
  },
  select() {
    return Promise.resolve(result);
  }
});

const withServer = async (callback) => {
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();

  try {
    await callback(`http://127.0.0.1:${port}`);
  } finally {
    await new Promise((resolve, reject) =>
      server.close((error) => error ? reject(error) : resolve())
    );
  }
};

const request = async (baseUrl, path, { role, id, method = "GET", body } = {}) => {
  const headers = {};
  if (role) {
    headers.Authorization = `Bearer ${jwt.sign(
      { id, role },
      process.env.JWT_SECRET
    )}`;
  }
  if (body !== undefined) headers["Content-Type"] = "application/json";

  const response = await fetch(`${baseUrl}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  const data = await response.json();
  return { status: response.status, data };
};

test("mounted API routes enforce roles and preserve frontend request/response contracts", async (t) => {
  const originalSecret = process.env.JWT_SECRET;
  const originals = {
    userFindOne: User.findOne,
    userCreate: User.create,
    donationCreate: FoodDonation.create,
    donationFind: FoodDonation.find,
    donationFindOneAndUpdate: FoodDonation.findOneAndUpdate,
    donationFindOneAndDelete: FoodDonation.findOneAndDelete,
    reservationCreate: Reservation.create,
    reservationFind: Reservation.find,
    reservationFindOne: Reservation.findOne,
    reservationFindOneAndUpdate: Reservation.findOneAndUpdate,
    bcryptCompare: bcrypt.compare
  };
  t.after(() => {
    User.findOne = originals.userFindOne;
    User.create = originals.userCreate;
    FoodDonation.create = originals.donationCreate;
    FoodDonation.find = originals.donationFind;
    FoodDonation.findOneAndUpdate = originals.donationFindOneAndUpdate;
    FoodDonation.findOneAndDelete = originals.donationFindOneAndDelete;
    Reservation.create = originals.reservationCreate;
    Reservation.find = originals.reservationFind;
    Reservation.findOne = originals.reservationFindOne;
    Reservation.findOneAndUpdate = originals.reservationFindOneAndUpdate;
    bcrypt.compare = originals.bcryptCompare;
    if (originalSecret === undefined) delete process.env.JWT_SECRET;
    else process.env.JWT_SECRET = originalSecret;
  });
  process.env.JWT_SECRET = "integration-test-secret";

  let registeredUser;
  User.findOne = async ({ email }) =>
    registeredUser?.email === email ? registeredUser : null;
  User.create = async (input) => {
    registeredUser = {
      _id: restaurantId,
      ...input,
      password: "hashed-password"
    };
    return registeredUser;
  };
  bcrypt.compare = async () => true;
  FoodDonation.create = async (input) => ({ ...donation, ...input });
  FoodDonation.find = () => mockQuery([donation]);
  FoodDonation.findOneAndUpdate = async (filter, update) => ({
    ...donation,
    ...update,
    _id: filter._id,
    status: update.status
  });
  FoodDonation.findOneAndDelete = async () => donation;
  Reservation.create = async (input) => ({
    _id: reservationId,
    ...input
  });
  Reservation.find = () => mockQuery([]);
  Reservation.findOne = () => ({
    select: async () => ({ donation: donationId })
  });
  Reservation.findOneAndUpdate = async (filter, update) => ({
    _id: filter._id,
    donation: donationId,
    ngo: filter.ngo,
    ...update
  });

  await withServer(async (baseUrl) => {
    const root = await request(baseUrl, "/");
    assert.equal(root.status, 200);
    assert.equal(root.data.success, true);

    const noToken = await request(baseUrl, "/api/donations/my");
    assert.equal(noToken.status, 401);
    const wrongDonationRole = await request(baseUrl, "/api/donations/my", {
      role: "ngo",
      id: ngoId
    });
    assert.equal(wrongDonationRole.status, 403);
    const wrongReservationRole = await request(baseUrl, "/api/reservations/my", {
      role: "restaurant",
      id: restaurantId
    });
    assert.equal(wrongReservationRole.status, 403);

    const registration = await request(baseUrl, "/api/auth/register", {
      method: "POST",
      body: {
        name: "Sample Restaurant",
        email: "restaurant@example.test",
        password: "secure-password",
        role: "restaurant"
      }
    });
    assert.equal(registration.status, 201);
    assert.equal(registration.data.user.role, "restaurant");
    assert.ok(registration.data.token);

    const login = await request(baseUrl, "/api/auth/login", {
      method: "POST",
      body: {
        email: "restaurant@example.test",
        password: "secure-password"
      }
    });
    assert.equal(login.status, 200);
    assert.ok(login.data.token);

    const create = await request(baseUrl, "/api/donations", {
      method: "POST",
      role: "restaurant",
      id: restaurantId,
      body: {
        foodName: donation.foodName,
        category: donation.category,
        quantity: donation.quantity,
        unit: donation.unit,
        expiryDate: donation.expiryDate,
        pickupAddress: donation.pickupAddress,
        city: donation.city
      }
    });
    assert.equal(create.status, 201);
    assert.equal(create.data.donation.restaurant, restaurantId);

    const restaurantList = await request(baseUrl, "/api/donations/my", {
      role: "restaurant",
      id: restaurantId
    });
    assert.equal(restaurantList.status, 200);
    assert.equal(restaurantList.data.donations.length, 1);
    assert.equal(restaurantList.data.donations[0]._id, donationId);
    assert.equal(restaurantList.data.donations[0].foodName, donation.foodName);

    const update = await request(baseUrl, `/api/donations/${donationId}`, {
      method: "PUT",
      role: "restaurant",
      id: restaurantId,
      body: { quantity: 8 }
    });
    assert.equal(update.status, 200);
    assert.equal(update.data.donation.quantity, 8);

    const remove = await request(baseUrl, `/api/donations/${donationId}`, {
      method: "DELETE",
      role: "restaurant",
      id: restaurantId
    });
    assert.equal(remove.status, 200);

    const available = await request(baseUrl, "/api/donations/available", {
      role: "ngo",
      id: ngoId
    });
    assert.equal(available.status, 200);
    assert.equal(available.data.donations.length, 1);
    assert.equal(available.data.donations[0]._id, donationId);
    assert.equal(available.data.donations[0].foodName, donation.foodName);

    const reserve = await request(baseUrl, `/api/reservations/${donationId}`, {
      method: "POST",
      role: "ngo",
      id: ngoId,
      body: { pickupDate: "2099-01-01" }
    });
    assert.equal(reserve.status, 201);
    assert.equal(reserve.data.reservation.ngo, ngoId);
    assert.equal(reserve.data.reservation.status, "confirmed");

    const history = await request(baseUrl, "/api/reservations/my", {
      role: "ngo",
      id: ngoId
    });
    assert.equal(history.status, 200);
    assert.deepEqual(history.data.reservations, []);

    const collect = await request(
      baseUrl,
      `/api/reservations/${reservationId}/collect`,
      { method: "PATCH", role: "ngo", id: ngoId }
    );
    assert.equal(collect.status, 200);
    assert.equal(collect.data.reservation.status, "collected");

    const invalidPickup = await request(baseUrl, `/api/reservations/${donationId}`, {
      method: "POST",
      role: "ngo",
      id: ngoId,
      body: { pickupDate: "not-a-date" }
    });
    assert.equal(invalidPickup.status, 400);

    const emptyLogin = await request(baseUrl, "/api/auth/login", {
      method: "POST",
      body: null
    });
    assert.equal(emptyLogin.status, 400);

    const emptyRegistration = await request(baseUrl, "/api/auth/register", {
      method: "POST",
      body: null
    });
    assert.equal(emptyRegistration.status, 400);

    const emptyDonation = await request(baseUrl, "/api/donations", {
      method: "POST",
      role: "restaurant",
      id: restaurantId,
      body: null
    });
    assert.equal(emptyDonation.status, 400);

    const malformedJsonResponse = await fetch(`${baseUrl}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{"
    });
    assert.equal(malformedJsonResponse.status, 400);
    assert.deepEqual(await malformedJsonResponse.json(), {
      success: false,
      message: "Invalid JSON request body"
    });

    const originalDonationCreate = FoodDonation.create;
    try {
      FoodDonation.create = async () => {
        const error = new Error("database details must not reach clients");
        error.name = "ValidationError";
        throw error;
      };
      const invalidModelDonation = await request(baseUrl, "/api/donations", {
        method: "POST",
        role: "restaurant",
        id: restaurantId,
        body: {
          foodName: donation.foodName,
          category: donation.category,
          quantity: donation.quantity,
          unit: donation.unit,
          expiryDate: donation.expiryDate,
          pickupAddress: donation.pickupAddress,
          city: donation.city
        }
      });
      assert.equal(invalidModelDonation.status, 400);
      assert.equal(invalidModelDonation.data.message, "Donation data is invalid");
      assert.equal(
        JSON.stringify(invalidModelDonation.data).includes("database details"),
        false
      );

      FoodDonation.create = async () => {
        throw new Error("private database connection detail");
      };
      const databaseFailure = await request(baseUrl, "/api/donations", {
        method: "POST",
        role: "restaurant",
        id: restaurantId,
        body: {
          foodName: donation.foodName,
          category: donation.category,
          quantity: donation.quantity,
          unit: donation.unit,
          expiryDate: donation.expiryDate,
          pickupAddress: donation.pickupAddress,
          city: donation.city
        }
      });
      assert.equal(databaseFailure.status, 500);
      assert.equal(databaseFailure.data.message, "Could not create donation");
      assert.equal(
        JSON.stringify(databaseFailure.data).includes("private database"),
        false
      );
    } finally {
      FoodDonation.create = originalDonationCreate;
    }
  });
});
