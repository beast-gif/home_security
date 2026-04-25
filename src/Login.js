import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const [isSignup, setIsSignup] = useState(false);
  const navigate = useNavigate();   // 👈 MUST BE HERE

  return (
    <div className="login-page">
      <div className="login-card">

        {/* Toggle Header */}
        <div className="auth-toggle">
          <button
            className={!isSignup ? "active" : ""}
            onClick={() => setIsSignup(false)}
          >
            Sign In
          </button>

          <button
            className={isSignup ? "active" : ""}
            onClick={() => setIsSignup(true)}
          >
            Create Account
          </button>
        </div>

        <h2>
          {isSignup ? "Create your account" : "Sign in to Area"}
        </h2>

        <p className="login-sub">
          {isSignup
            ? "Set up access for your CCTV dashboard"
            : "Access your CCTV monitoring dashboard"}
        </p>

        {isSignup && (
          <input
            type="text"
            placeholder="Full Name"
            className="login-input"
          />
        )}

        <input
          type="text"
          placeholder="Email"
          className="login-input"
        />

        <input
          type="password"
          placeholder="Password"
          className="login-input"
        />

        {isSignup && (
          <input
            type="password"
            placeholder="Confirm Password"
            className="login-input"
          />
        )}

        <button
          className="login-btn-primary"
          onClick={() => navigate("/dashboard")}
        >
          {isSignup ? "Create Account" : "Login"}
        </button>

        <p className="login-footer">
          Protected by end-to-end encryption
        </p>

      </div>
    </div>
  );
}

export default Login;
