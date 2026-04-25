import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./alert.css";

function Dashboard() {
  const navigate = useNavigate();
  const [selectedCamera, setSelectedCamera] = useState(null);

  const cameras = [
    { name: "Gate Camera", status: "online" },
    { name: "Parking", status: "online" },
    { name: "Lift Area", status: "offline" },
    { name: "Main Entrance", status: "online" },
  ];

  return (
    <div className="dashboard-layout">

      {/* SIDEBAR */}
      <div className="sidebar">
        <div>
          <div className="sidebar-logo">
            <span className="logo-dot"></span>
            AREA
          </div>

          <div className="sidebar-menu">
            <div className="menu-item active">📊 Dashboard</div>
            <div className="menu-item">📷 Cameras</div>
            <div
                className="menu-item"
                onClick={() => navigate("/alerts")}
              >
                🚨 Alerts
              </div>
            <div className="menu-item">📜 Logs</div>
            <div
                className="menu-item"
                onClick={() => navigate("/settings")}
              >
                ⚙️ Settings
              </div>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="dashboard-main">

        {/* TOP BAR */}
        <div className="dashboard-top">
          <h2>Live CCTV Monitoring</h2>

          <div className="top-right">
            <div className="system-status">
              <span className="live-dot"></span>
              System Active
            </div>

            <button
              className="logout-btn"
              onClick={() => navigate("/")}
            >
              Logout
            </button>
          </div>
        </div>

        {/* CAMERA GRID */}
        <div className="camera-grid">
          {cameras.map((cam, index) => (
            <div
              key={index}
              className="camera-card"
              onClick={() => setSelectedCamera(cam)}
            >
              <div className="camera-header">
                {cam.name}
                <span className={`status ${cam.status}`}>
                  {cam.status}
                </span>
              </div>

              <div className="camera-feed">
                <span className="live-badge">LIVE</span>
                <div className="fake-feed"></div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* FULLSCREEN OVERLAY */}
      {selectedCamera && (
        <div
          className="fullscreen-overlay"
          onClick={() => setSelectedCamera(null)}
        >
          <div
            className="fullscreen-content"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="fullscreen-header">
              <span>{selectedCamera.name}</span>
              <button
                className="close-btn"
                onClick={() => setSelectedCamera(null)}
              >
                ✕
              </button>
            </div>

            <div className="fullscreen-feed">
              <span className="live-badge big">LIVE</span>
              <div className="fake-feed"></div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default Dashboard;