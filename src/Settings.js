import { useNavigate } from "react-router-dom";
import "./Settings.css";

function Settings() {
  const navigate = useNavigate();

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
            <div className="menu-item" onClick={() => navigate("/dashboard")}>
              📊 Dashboard
            </div>

            <div className="menu-item">
              📷 Cameras
            </div>

            <div className="menu-item" onClick={() => navigate("/alerts")}>
              🚨 Alerts
            </div>

            <div className="menu-item">
              📜 Logs
            </div>

            <div className="menu-item active">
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


      {/* MAIN CONTENT */}
      <div className="dashboard-main">

        {/* TOP BAR */}
        <div className="dashboard-top">

          <h2>System Settings</h2>

          <div className="system-status">
            <span className="live-dot"></span>
            System Active
          </div>

        </div>


        {/* ✅ SETTINGS PAGE WRAPPER */}
        <div className="settings-page">

          <div className="settings-container">

            <div className="settings-grid">


              {/* ACCOUNT */}
              <div className="settings-card">

                <h3>Account</h3>

                <label>Email</label>
                <input value="admin@area.com" readOnly />

                <label>Change Password</label>
                <input placeholder="New password" />

                <button className="save-btn">
                  Save Changes
                </button>

              </div>



              {/* SYSTEM */}
              <div className="settings-card">

                <h3>System</h3>

                <label>System Name</label>
                <input value="AREA CCTV" readOnly />

                <label>Location</label>
                <input value="Main Building" readOnly />

                <button className="save-btn">
                  Update System
                </button>

              </div>



              {/* NOTIFICATIONS */}
              <div className="settings-card">

                <h3>Notifications</h3>

                <div className="toggle">
                  <span>Email Alerts</span>
                  <input type="checkbox" defaultChecked />
                </div>

                <div className="toggle">
                  <span>SMS Alerts</span>
                  <input type="checkbox" />
                </div>

                <div className="toggle">
                  <span>Sound Alerts</span>
                  <input type="checkbox" defaultChecked />
                </div>

              </div>



              {/* SYSTEM INFO */}
              <div className="settings-card">

                <h3>System Info</h3>

                <p>
                  Status: <span className="online">Online</span>
                </p>

                <p>
                  Cameras Connected: 4
                </p>

                <p>
                  Version: 1.0.0
                </p>

              </div>


            </div>

          </div>

        </div>
        {/* ✅ WRAPPER ENDS */}


      </div>

    </div>
  );
}

export default Settings;