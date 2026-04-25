import { useNavigate } from "react-router-dom";
import "./alert.css";
import "./Dashboard.css";

function Alerts() {
  const navigate = useNavigate();

  const alerts = [
    {
      id: 1,
      camera: "Gate Camera",
      message: "Motion detected",
      time: "12:41 PM",
      type: "critical",
    },
    {
      id: 2,
      camera: "Lift Area",
      message: "Camera offline",
      time: "12:39 PM",
      type: "warning",
    },
    {
      id: 3,
      camera: "Parking",
      message: "Unauthorized access detected",
      time: "12:20 PM",
      type: "critical",
    },
    {
      id: 4,
      camera: "Main Entrance",
      message: "System restarted",
      time: "11:58 AM",
      type: "info",
    },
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

            <div
              className="menu-item"
              onClick={() => navigate("/dashboard")}
            >
              📊 Dashboard
            </div>

            <div className="menu-item">
              📷 Cameras
            </div>

            <div className="menu-item active">
              🚨 Alerts
            </div>

            <div className="menu-item">
              📜 Logs
            </div>

            <div
                className="menu-item"
                onClick={() => navigate("/settings")}
                >
                ⚙️ Settings
                </div>

          </div>
        </div>

        <button
          className="sidebar-logout"
          onClick={() => navigate("/")}
        >
          Logout
        </button>

      </div>


      {/* MAIN */}
      <div className="dashboard-main">

        <div className="dashboard-top">
          <h2>Security Alerts</h2>

          <div className="system-status">
            <span className="live-dot"></span>
            System Active
          </div>
        </div>


        {/* ALERT LIST */}
        <div className="alerts-container">

          {alerts.map((alert) => (
            <div
              key={alert.id}
              className={`alert-card ${alert.type}`}
            >

              <div className="alert-left">

                <div className={`alert-radar ${alert.type}`}></div>

                <div>
                  <div className="alert-message">
                    {alert.message}
                  </div>

                  <div className="alert-camera">
                    {alert.camera}
                  </div>
                </div>

              </div>

              <div className="alert-time">
                {alert.time}
              </div>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}

export default Alerts;