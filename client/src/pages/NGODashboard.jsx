
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Heart,
  Search,
  MapPin,
  Calendar,
  Package,
  Home,
  LogOut,
  RefreshCw
} from "lucide-react";
import API from "../services/api";
import "../App.css";
import "./NGODashboardSidebar.css";

const toLocalDateString = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const getTimezoneOffsetForDate = (dateString) => {
  const [year, month, day] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day).getTimezoneOffset();
};

const getTomorrowLocalDate = () => {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return toLocalDateString(date);
};

function NGODashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [donations, setDonations] = useState([]);
  const [pickupDates, setPickupDates] = useState({});
  const [minimumPickupDate] = useState(getTomorrowLocalDate);
  const [loading, setLoading] = useState(true);
  const [reservingId, setReservingId] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");

  const fetchDonations = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await API.get("/donations/available");

      const data = response.data;
      const list = Array.isArray(data)
        ? data
        : data.donations || data.data || [];

      setDonations(list);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load donations. Please check your backend."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDonations();
  }, []);

  const handleReserve = async (donationId) => {
    const pickupDate = pickupDates[donationId];

    if (!pickupDate) {
      setError("Please select a pickup date before reserving.");
      return;
    }

    setError("");
    setMessage("");
    setReservingId(donationId);

    try {
      await API.post(`/reservations/${donationId}`, {
        pickupDate,
        pickupTimezoneOffsetMinutes: getTimezoneOffsetForDate(pickupDate)
      });

      setMessage("Food donation reserved successfully!");
      fetchDonations();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Reservation failed. Please try again."
      );
    } finally {
      setReservingId("");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const filteredDonations = donations.filter((donation) =>
    `${donation.foodName} ${donation.category} ${donation.city}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="ngo-dashboard ngo-dashboard-shell">
      <aside className="ngo-sidebar" aria-label="NGO dashboard navigation">
        <Link to="/" className="ngo-sidebar-brand">
          <span className="ngo-sidebar-brand-icon"><Heart size={21} /></span>
          <span>
            FoodBridge
            <small>NGO Portal</small>
          </span>
        </Link>

        <span className="ngo-sidebar-label">WORKSPACE</span>
        <nav className="ngo-sidebar-nav">
          <a className="active" href="#ngo-overview">
            <Home size={18} />
            Overview
          </a>
          <a href="#available-food">
            <Package size={18} />
            Available Food
          </a>
        </nav>

        <div className="ngo-sidebar-footer">
          <div className="ngo-sidebar-note">
            <Heart size={18} />
            <p>Thank you for helping good food reach the people who need it.</p>
          </div>
          <button className="ngo-sidebar-logout" onClick={handleLogout}>
            <LogOut size={18} />
            Log out
          </button>
        </div>
      </aside>

      <div className="ngo-dashboard-content">
        <header className="ngo-topbar">
          <div>
            <span>NGO DASHBOARD</span>
            <h2>Welcome, {user.name || "NGO"}!</h2>
          </div>
        </header>

        <main className="ngo-main" id="ngo-overview">

        <section className="ngo-welcome">
          <div>
            <span className="dashboard-tag">NGO PORTAL</span>
            <h1>Discover Food Donations</h1>
            <p>
              Find available surplus food from restaurants and reserve
              it for the communities you support.
            </p>
          </div>

          <div className="welcome-icon">
            <Heart size={48} />
          </div>
        </section>

        <section className="ngo-stats">
          <div className="ngo-stat-card">
            <Package size={25} />
            <div>
              <h2>{donations.length}</h2>
              <p>Available Donations</p>
            </div>
          </div>

          <div className="ngo-stat-card">
            <Heart size={25} />
            <div>
              <h2>Share</h2>
              <p>Support Your Community</p>
            </div>
          </div>
        </section>

        <section className="donations-section" id="available-food">
          <div className="donations-heading">
            <div>
              <h2>Available Food</h2>
              <p>Explore food donations near your community.</p>
            </div>

            <button
              className="refresh-btn"
              onClick={fetchDonations}
              disabled={loading}
            >
              <RefreshCw size={17} /> Refresh
            </button>
          </div>

          <div className="donation-search">
            <Search size={19} />
            <input
              type="text"
              placeholder="Search food, category or city..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {error && <div className="dashboard-error">{error}</div>}
          {message && <div className="dashboard-success">{message}</div>}

          {loading ? (
            <div className="dashboard-empty">Loading food donations...</div>
          ) : filteredDonations.length === 0 ? (
            <div className="dashboard-empty">
              <Package size={40} />
              <h3>No donations available</h3>
              <p>New restaurant donations will appear here.</p>
            </div>
          ) : (
            <div className="donation-grid">
              {filteredDonations.map((donation) => (
                <article className="donation-card" key={donation._id}>
                  <div className="donation-card-top">
                    <span className="food-category">
                      {donation.category || "Food"}
                    </span>
                    <Package size={25} />
                  </div>

                  <h3>{donation.foodName}</h3>

                  <p className="food-description">
                    {donation.description || "Fresh food available for donation."}
                  </p>

                  <div className="donation-details">
                    <p>
                      <Package size={16} />
                      {donation.quantity} {donation.unit || ""}
                    </p>

                    <p>
                      <MapPin size={16} />
                      {donation.city || donation.pickupAddress || "Location not provided"}
                    </p>

                    <p>
                      <Calendar size={16} />
                      Expires: {donation.expiryDate
                        ? new Date(donation.expiryDate).toLocaleDateString()
                        : "Not specified"}
                    </p>
                  </div>

                  <label className="pickup-label">
                    Select Pickup Date
                  </label>

                  <input
                    className="pickup-date-input"
                    type="date"
                    min={minimumPickupDate}
                    value={pickupDates[donation._id] || ""}
                    onChange={(e) =>
                      setPickupDates({
                        ...pickupDates,
                        [donation._id]: e.target.value
                      })
                    }
                  />

                  <button
                    className="reserve-btn"
                    onClick={() => handleReserve(donation._id)}
                    disabled={reservingId === donation._id}
                  >
                    {reservingId === donation._id
                      ? "Reserving..."
                      : "Reserve Food"}
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>

        </main>
      </div>
    </div>
  );
}

export default NGODashboard;
