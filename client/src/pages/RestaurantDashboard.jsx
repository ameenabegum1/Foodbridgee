
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "./RestaurantDashboard.css";

function RestaurantDashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    foodName: "",
    description: "",
    category: "Cooked Meals",
    quantity: "",
    unit: "Meals",
    expiryDate: "",
    pickupAddress: "",
    city: ""
  });

  const fetchDonations = async () => {
    try {
      setLoading(true);
      const response = await API.get("/donations/my");
      setDonations(response.data.donations || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load donations"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDonations();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const donationData = {
        ...form,
        quantity: Number(form.quantity),
        expiryDate: new Date(form.expiryDate).toISOString()
      };

      const response = await API.post("/donations", donationData);

      setMessage(
        response.data.message || "Food donation added successfully!"
      );

      setForm({
        foodName: "",
        description: "",
        category: "Cooked Meals",
        quantity: "",
        unit: "Meals",
        expiryDate: "",
        pickupAddress: "",
        city: ""
      });

      await fetchDonations();
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to add food donation"
      );
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this donation?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/donations/${id}`);
      setMessage("Donation deleted successfully!");
      setError("");
      await fetchDonations();
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not delete donation"
      );
    }
  };

  const availableCount = donations.filter(
    (item) => item.status === "available"
  ).length;

  const reservedCount = donations.filter(
    (item) => item.status === "reserved"
  ).length;

  return (
    <div className="restaurant-dashboard">

      <header className="restaurant-header">
        <div>
          <h1>FoodBridge</h1>
          <p>Restaurant Dashboard</p>
        </div>

        <div className="header-right">
          <span>Welcome, {user.name || "Restaurant"}!</span>
          <Link to="/" className="home-link">Home</Link>
        </div>
      </header>

      <main className="restaurant-container">

        <section className="dashboard-intro">
          <h2>Manage Your Food Donations</h2>
          <p>
            Share surplus food with NGOs and help reduce food waste.
          </p>
        </section>

        <section className="restaurant-stats">
          <div className="stat-card">
            <h3>{donations.length}</h3>
            <p>Total Donations</p>
          </div>

          <div className="stat-card">
            <h3>{availableCount}</h3>
            <p>Available</p>
          </div>

          <div className="stat-card">
            <h3>{reservedCount}</h3>
            <p>Reserved</p>
          </div>
        </section>

        {message && <div className="success-message">{message}</div>}
        {error && <div className="error-message">{error}</div>}

        <section className="donation-form-section">
          <h2>+ Add New Food Donation</h2>

          <form onSubmit={handleSubmit} className="donation-form">

            <div className="form-group">
              <label>Food Name *</label>
              <input
                type="text"
                name="foodName"
                placeholder="Example: Vegetable Rice"
                value={form.foodName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Food Category *</label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                required
              >
                <option>Cooked Meals</option>
                <option>Bakery</option>
                <option>Fruits</option>
                <option>Vegetables</option>
                <option>Dairy</option>
                <option>Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>Quantity *</label>
              <input
                type="number"
                name="quantity"
                min="1"
                placeholder="Enter quantity"
                value={form.quantity}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Unit *</label>
              <select
                name="unit"
                value={form.unit}
                onChange={handleChange}
                required
              >
                <option>Meals</option>
                <option>Kg</option>
                <option>Packets</option>
              </select>
            </div>

            <div className="form-group">
              <label>Expiry Date and Time *</label>
              <input
                type="datetime-local"
                name="expiryDate"
                value={form.expiryDate}
                onChange={handleChange}
                min={new Date().toISOString().slice(0, 16)}
                required
              />
            </div>

            <div className="form-group">
              <label>City *</label>
              <input
                type="text"
                name="city"
                placeholder="Enter city"
                value={form.city}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group full-width">
              <label>Pickup Address *</label>
              <input
                type="text"
                name="pickupAddress"
                placeholder="Enter complete pickup address"
                value={form.pickupAddress}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group full-width">
              <label>Description</label>
              <textarea
                name="description"
                placeholder="Describe the food and its condition..."
                value={form.description}
                onChange={handleChange}
                rows="3"
              />
            </div>

            <button type="submit" className="submit-donation">
              Add Food Donation
            </button>

          </form>
        </section>

        <section className="my-donations-section">
          <h2>My Food Donations</h2>

          {loading ? (
            <p>Loading donations...</p>
          ) : donations.length === 0 ? (
            <div className="empty-state">
              <h3>No donations yet</h3>
              <p>Add your first food donation using the form above.</p>
            </div>
          ) : (
            <div className="donation-grid">
              {donations.map((donation) => (
                <div className="donation-card" key={donation._id}>
                  <div className="donation-card-top">
                    <h3>{donation.foodName}</h3>
                    <span className={`status ${donation.status}`}>
                      {donation.status}
                    </span>
                  </div>

                  <p><strong>Category:</strong> {donation.category}</p>
                  <p>
                    <strong>Quantity:</strong> {donation.quantity} {donation.unit}
                  </p>
                  <p>
                    <strong>City:</strong> {donation.city}
                  </p>
                  <p>
                    <strong>Pickup:</strong> {donation.pickupAddress}
                  </p>
                  <p>
                    <strong>Expiry:</strong>{" "}
                    {new Date(donation.expiryDate).toLocaleString()}
                  </p>

                  {donation.description && (
                    <p>{donation.description}</p>
                  )}

                  {donation.status === "available" && (
                    <button
                      className="delete-donation"
                      onClick={() => handleDelete(donation._id)}
                    >
                      Delete Donation
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

      </main>
    </div>
  );
}

export default RestaurantDashboard;
