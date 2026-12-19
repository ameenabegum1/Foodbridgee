
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Heart, User, Mail, Lock, Phone, MapPin } from "lucide-react";
import API from "../services/api";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "restaurant",
    phone: "",
    address: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await API.post("/auth/register", form);
      const { token, user } = response.data || {};

      if (
        typeof token !== "string" ||
        !token.trim() ||
        !user ||
        typeof user !== "object" ||
        Array.isArray(user) ||
        !["restaurant", "ngo"].includes(user.role) ||
        user.role !== form.role
      ) {
        setError("The server returned an invalid registration response. Please try again.");
        return;
      }

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      if (user.role === "restaurant") {
        navigate("/restaurant-dashboard");
      } else {
        navigate("/ngo-dashboard");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card register-card">
        <Link to="/" className="auth-logo">
          <Heart size={25} /> FoodBridge
        </Link>

        <h2>Create Your Account</h2>
        <p className="auth-subtitle">
          Join us to reduce food waste and help communities.
        </p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <label>Full Name / Organization Name</label>
          <div className="input-wrapper">
            <User size={18} />
            <input
              name="name"
              placeholder="Enter your name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <label>Email Address</label>
          <div className="input-wrapper">
            <Mail size={18} />
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <label>Password</label>
          <div className="input-wrapper">
            <Lock size={18} />
            <input
              type="password"
              name="password"
              placeholder="Minimum 6 characters"
              minLength={6}
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <label>Phone Number</label>
          <div className="input-wrapper">
            <Phone size={18} />
            <input
              type="tel"
              name="phone"
              placeholder="Enter phone number"
              value={form.phone}
              onChange={handleChange}
            />
          </div>

          <label>Address</label>
          <div className="input-wrapper">
            <MapPin size={18} />
            <input
              name="address"
              placeholder="Enter your address"
              value={form.address}
              onChange={handleChange}
            />
          </div>

          <label>Register As</label>
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="role-select"
          >
            <option value="restaurant">Restaurant</option>
            <option value="ngo">NGO</option>
          </select>

          <button className="auth-submit" disabled={loading}>
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
