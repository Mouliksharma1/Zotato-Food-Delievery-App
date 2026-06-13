import "../theme.css";
import "../auth.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function UserRegister() {
  const navigate = useNavigate();
  return (
    <div className="auth-container">
      <div className="auth-wrapper">
        {/* Auth Header */}
        <div className="auth-header">
          <h1 className="auth-title">Create Account</h1>
          <p className="auth-subtitle">
            Join us and explore amazing restaurants
          </p>
        </div>

        {/* Registration Form Card */}
        <div className="auth-card">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const restaurantName = e.target.fullname.value;
              const email = e.target.email.value;
              const password = e.target.password.value;
              try {
                await axios.post(
                  "http://localhost:3000/auth/user/register",
                  {
                    fullName: restaurantName,
                    email,
                    password,
                  },
                  {
                    withCredentials: true,
                  },
                );
                navigate("/user/home");
                console.log("User registration successful!");
              } catch (error) {
                console.log("STATUS:", error.response?.status);
                console.log("DATA:", error.response?.data);
              }
            }}
          >
            {/* Full Name Field */}
            <div className="form-group">
              <label htmlFor="fullname">Full Name</label>
              <input
                type="text"
                id="fullname"
                name="fullname"
                placeholder="John Doe"
                required
              />
            </div>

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

            {/* Phone Number Field */}

            {/* Password Field */}
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="At least 8 characters"
                required
              />
              <div className="helper-text">
                Must contain uppercase, lowercase, and numbers
              </div>
            </div>

            {/* Confirm Password Field */}

            {/* Terms & Conditions */}
            <div
              className="checkbox-group"
              style={{ marginBottom: "var(--spacing-lg)" }}
            >
              <div className="checkbox-wrapper">
                <input type="checkbox" id="terms" name="terms" required />
                <label htmlFor="terms" className="checkbox-label">
                  I agree to the{" "}
                  <Link
                    to={"/user/termsandconditions"}
                    style={{
                      color: "var(--accent-color)",
                      textDecoration: "none",
                    }}
                  >
                    Terms & Conditions
                  </Link>{" "}
                  and{" "}
                  <Link
                    to={"/user/termsandconditions"}
                    style={{
                      color: "var(--accent-color)",
                      textDecoration: "none",
                    }}
                  >
                    Privacy Policy
                  </Link>
                </label>
              </div>
            </div>

            {/* Register Button */}
            <button type="submit" className="btn btn-primary">
              Create Account
            </button>
          </form>

          {/* Divider */}
          <div className="form-divider">
            <span className="form-divider-text">Or sign up with</span>
          </div>

          {/* Social Registration */}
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

          {/* Login Link */}
          <div className="auth-link">
            Already have an account? <Link to="/user/login">Sign in here</Link>
          </div>

          {/* Partner Signup Link */}
          <div className="auth-link" style={{ marginTop: "var(--spacing-md)" }}>
            Want to partner with us?{" "}
            <Link to="/partner/register">Register your restaurant</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
