
import { Link } from "react-router-dom";
import {
  Heart,
  Utensils,
  Users,
  Leaf,
  ArrowRight,
  HandHeart,
  Clock,
  ShieldCheck,
  Recycle,
  MapPin,
  Menu
} from "lucide-react";

import "./App.css";

function Home() {
  return (
    <div className="home-page">

      {/* NAVBAR */}
      <nav className="navbar">
        <Link to="/" className="logo">
          <Heart size={28} />
          <span>FoodBridge</span>
        </Link>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#features">Features</a>
        </div>

        <div className="nav-buttons">
          <Link to="/login" className="login-btn">Login</Link>
          <Link to="/register" className="register-btn">
            Get Started
          </Link>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero-section" id="home">
        <div className="hero-content">
          <span className="hero-tag">
            <Leaf size={16} /> Together for a better tomorrow
          </span>

          <h1>
            Share Food.
            <br />
            <span>Spread Happiness.</span>
          </h1>

          <p>
            FoodBridge connects restaurants with NGOs to redistribute
            surplus food to people in need. Reduce food waste and
            make every meal count.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="primary-btn">
              Join FoodBridge <ArrowRight size={18} />
            </Link>

            <a href="#how-it-works" className="secondary-btn">
              Learn More
            </a>
          </div>

          <div className="hero-trust">
            <div>
              <Users size={19} />
              <span>Community Driven</span>
            </div>
            <div>
              <Heart size={19} />
              <span>Making an Impact</span>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=85"
            alt="Fresh and healthy food"
          />

          <div className="floating-card">
            <div className="floating-icon">
              <HandHeart size={25} />
            </div>
            <div>
              <strong>Share More, Waste Less</strong>
              <p>Every meal makes a difference.</p>
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT SECTION */}
      <section className="impact-section">
        <div className="impact-item">
          <Utensils size={30} />
          <h2>100%</h2>
          <p>Food Worth Sharing</p>
        </div>

        <div className="impact-item">
          <Users size={30} />
          <h2>Community</h2>
          <p>Connected Together</p>
        </div>

        <div className="impact-item">
          <Leaf size={30} />
          <h2>Less Waste</h2>
          <p>A Greener Environment</p>
        </div>

        <div className="impact-item">
          <Heart size={30} />
          <h2>More Care</h2>
          <p>Helping People in Need</p>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about-section" id="about">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1000&q=85"
            alt="Community food support"
          />
        </div>

        <div className="about-content">
          <span className="section-tag">ABOUT FOODBRIDGE</span>

          <h2>
            Connecting Surplus Food
            <span> With Those Who Need It</span>
          </h2>

          <p>
            Every day, restaurants have surplus food while many people
            struggle to access nutritious meals. FoodBridge helps close
            this gap by creating a connection between food donors and
            organizations that support communities.
          </p>

          <p>
            Restaurants can share available food donations, and
            registered NGOs can discover and reserve them for collection.
          </p>

          <Link to="/register" className="text-link">
            Become a Member <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how-section" id="how-it-works">
        <div className="section-heading">
          <span className="section-tag">SIMPLE PROCESS</span>
          <h2>How FoodBridge Works</h2>
          <p>
            Three simple steps to turn surplus food into meaningful support.
          </p>
        </div>

        <div className="steps-container">
          <div className="step-card">
            <div className="step-icon">
              <Utensils size={30} />
            </div>
            <span className="step-number">01</span>
            <h3>Restaurants Donate</h3>
            <p>
              Restaurants register and list their available surplus food
              with quantity, expiry date and pickup details.
            </p>
          </div>

          <div className="step-card">
            <div className="step-icon">
              <Users size={30} />
            </div>
            <span className="step-number">02</span>
            <h3>NGOs Reserve</h3>
            <p>
              NGOs browse available food donations and reserve suitable
              food for the communities they support.
            </p>
          </div>

          <div className="step-card">
            <div className="step-icon">
              <HandHeart size={30} />
            </div>
            <span className="step-number">03</span>
            <h3>Food Reaches People</h3>
            <p>
              NGOs collect reserved food and distribute it to people
              who need it.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features-section" id="features">
        <div className="section-heading">
          <span className="section-tag">OUR FEATURES</span>
          <h2>What Makes FoodBridge Special?</h2>
          <p>
            A simple platform designed to make food sharing easier and more
            organized.
          </p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <Recycle size={27} />
            </div>
            <h3>Reduce Food Waste</h3>
            <p>
              Give surplus food a purpose instead of letting it go to waste.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <Clock size={27} />
            </div>
            <h3>Quick Reservations</h3>
            <p>
              NGOs can easily discover and reserve available food donations.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <MapPin size={27} />
            </div>
            <h3>Pickup Information</h3>
            <p>
              Access donation details and pickup locations in one place.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <ShieldCheck size={27} />
            </div>
            <h3>Role-Based Accounts</h3>
            <p>
              Separate dashboards for restaurants and NGOs to manage their
              activities.
            </p>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="cta-section">
        <h2>Be Part of the Change</h2>
        <p>
          Your surplus food can become someone's next meal.
          Join FoodBridge and make a difference.
        </p>

        <Link to="/register" className="cta-button">
          Get Started Today <ArrowRight size={18} />
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-brand">
          <Link to="/" className="logo">
            <Heart size={25} />
            <span>FoodBridge</span>
          </Link>
          <p>
            Connecting surplus food with communities in need.
            Together, we can reduce waste and spread kindness.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#how-it-works">How It Works</a>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>

        <div className="footer-links">
          <h3>Get Involved</h3>
          <p>Restaurants can donate surplus food.</p>
          <p>NGOs can reserve and distribute food.</p>
        </div>

        <div className="footer-bottom">
          <p>© 2026 FoodBridge. All rights reserved.</p>
          <p>Made with <Heart size={14} /> for a better community.</p>
        </div>
      </footer>

    </div>
  );
}

export default Home;
