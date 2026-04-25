import "./App.css";
import { Routes, Route, Link } from "react-router-dom";
import Login from "./Login";
import Dashboard from "./Dashboard";
import Alerts from "./Alerts";
import Settings from "./Settings";


/* LANDING COMPONENT */
function Landing() {
  return (
    <div className="page">

      <nav className="navbar">
        <div className="logo">Area</div>

        <div className="nav-center-box">
          <span>Benefits</span>
          <span>Specifications</span>
          <span>How-to</span>
          <span>Contact Us</span>
        </div>

        <Link to="/login" className="nav-btn">
          Login →
        </Link>
      </nav>

      <section className="hero">
        <h1>
          Real-Time CCTV Monitoring.
          <br />
          <span className="accent">Total Control.</span>
        </h1>

        <p className="sub">
          Monitor gates, parking, lifts and common areas instantly.
          Secure access. Live feeds. Smart infrastructure.
        </p>

        <div className="visual-section">
          <div className="shape"></div>

          <div className="device">
            <div className="device-frame">
              <img
                src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
                alt="preview"
              />
            </div>
          </div>
        </div>

      </section>
    </div>
  );
}

/* ROUTES */
function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/alerts" element={<Alerts />} />
      <Route path="/settings" element={<Settings />} />
    </Routes>
  );
}

export default App;
