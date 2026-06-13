import { Link, useNavigate } from "react-router-dom";
import "../theme.css";
import "../auth.css";
import axios from "axios";

export default function PartnerLogin() {
  const navigate = useNavigate();
  return (
    <div className="auth-container">
      <div className="auth-wrapper">
        {/* Auth Header */}
        <div className="auth-header">
          <h1 className="auth-title">Partner Dashboard</h1>
          <p className="auth-subtitle">
            Access your restaurant management portal
          </p>
        </div>

        {/* Partner Login Form Card */}
        <div className="auth-card">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const email = e.target.email.value;
              const password = e.target.password.value;
              try {
                await axios.post(
                  "http://localhost:3000/auth/user/food-partner/login",
                  {
                    email,
                    password,
                  },
                  {
                    withCredentials: true,
                  },
                );
                navigate("/partner/dashboard");
                console.log("Partner Login successful!");
              } catch (error) {
                console.log("STATUS:", error.response?.status);
                console.log("DATA:", error.response?.data);
              }
            }}
          >
            {/* Restaurant Email Field */}
            <div className="form-group">
              <label htmlFor="email">Restaurant Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="contact@restaurant.com"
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
                <input type="checkbox" id="remember" name="remember" />
                <label htmlFor="remember" className="checkbox-label">
                  Remember me
                </label>
              </div>
              <Link to={"/user/forget-password"}>
                <span
                  style={{
                    color: "var(--accent-color)",
                    textDecoration: "none",
                    fontWeight: "var(--font-weight-semibold)",
                    transition: "color var(--transition-fast)",
                    cursor: "pointer",
                  }}
                >
                  Forgot password?
                </span>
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
            <button className="btn-social">
              <span>Google</span>
            </button>
          </div>

          {/* Sign Up Link */}
          <div className="auth-link">
            New restaurant partner?{" "}
            <Link to="/partner/register">Register your restaurant</Link>
          </div>

          {/* User Login Link */}
          <div className="auth-link" style={{ marginTop: "var(--spacing-md)" }}>
            Are you a customer? <Link to="/user/login">Order food here</Link>
          </div>

          {/* Support Link */}
          <div
            className="auth-link"
            style={{
              marginTop: "var(--spacing-md)",
              fontSize: "var(--font-size-xs)",
            }}
          >
            Need help?{" "}
            <Link to={'/user/contact'} style={{ color: "var(--text-secondary)" }}>
              Contact support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
