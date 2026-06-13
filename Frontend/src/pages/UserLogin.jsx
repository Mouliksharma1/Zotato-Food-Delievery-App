import "../theme.css";
import "../auth.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function UserLogin() {
  const navigate = useNavigate();
  return (
    <div className="auth-container">
      <div className="auth-wrapper">
        {/* Auth Header */}
        <div className="auth-header">
          <h1 className="auth-title">Welcome Back</h1>
          <p className="auth-subtitle">Sign in to your account to continue</p>
        </div>

        {/* Login Form Card */}
        <div className="auth-card">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const email = e.target.email.value;
              const password = e.target.password.value;
              try {
                await axios.post(
                  "http://localhost:3000/auth/user/login",
                  {
                    email,
                    password,
                  },
                  {
                    withCredentials: true,
                  },
                );
                navigate("/user/home");
                console.log("User Login successful!");
              } catch (error) {
                console.log("STATUS:", error.response?.status);
                console.log("DATA:", error.response?.data);
              }
            }}
          >
            {/* Email Field */}
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="you@example.com"
                required
              />
            </div>

            {/* Password Field */}
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Enter your password"
                required
              />
            </div>

            {/* Remember Me & Forgot Password */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "var(--spacing-lg)",
                fontSize: "var(--font-size-sm)",
              }}
            >
              <div className="checkbox-wrapper">
              </div>
              <Link
                to={"/user/forget-password"}
                style={{
                  color: "var(--accent-color)",
                  textDecoration: "none",
                  fontWeight: "var(--font-weight-semibold)",
                  transition: "color var(--transition-fast)",
                }}
              >
                Forgot password?
              </Link>
            </div>

            {/* Login Button */}
            <button type="submit" className="btn btn-primary">
              Sign In
            </button>
          </form>

          {/* Divider */}
          <div className="form-divider">
            <span className="form-divider-text">Or continue with</span>
          </div>

          {/* Social Login */}
          <div className="social-buttons">
            <button
              onClick={() => {
                window.location.href = "http://localhost:3000/auth/user/google";
              }}
              style={{
                width: "100%",
                padding: "12px",
                marginTop: "15px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                borderRadius: "10px",
                border: "1px solid #dadce0",
                background: "#ffffff",
                color: "#3c4043",
                fontSize: "14px",
                fontWeight: "500",
                cursor: "pointer",
                transition: "all 0.2s ease",
                boxShadow: "0 1px 2px rgba(0,0,0,0.08)",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = "#f8f9fa";
                e.currentTarget.style.boxShadow = "0 2px 6px rgba(0,0,0,0.12)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = "#ffffff";
                e.currentTarget.style.boxShadow = "0 1px 2px rgba(0,0,0,0.08)";
              }}
            >
              {/* Google Logo */}
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="google"
                style={{ width: "18px", height: "18px" }}
              />
              Continue with Google
            </button>
          </div>

          {/* Sign Up Link */}
          <div className="auth-link">
            Don't have an account? <Link to="/user/register">Sign up here</Link>
          </div>

          {/* Partner Login Link */}
          <div className="auth-link" style={{ marginTop: "var(--spacing-md)" }}>
            Are you a restaurant partner?{" "}
            <Link to="/partner/login">Login here</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
