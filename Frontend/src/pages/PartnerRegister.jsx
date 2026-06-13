import "../theme.css";
import "../auth.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function PartnerRegister() {
  const navigate = useNavigate();
  return (
    <div className="auth-container">
      <div className="auth-wrapper">
        {/* Auth Header */}
        <div className="auth-header">
          <h1 className="auth-title">Partner Registration</h1>
          <p className="auth-subtitle">Grow your restaurant business with us</p>
        </div>

        {/* Partner Registration Form Card */}
        <div className="auth-card">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const restaurantName = e.target["restaurant-name"].value;
              const ownerName = e.target["owner-name"].value;
              const email = e.target.email.value;
              const phone = e.target.phone.value;
              const address = e.target.address.value;
              const password = e.target.password.value;
              try {
                await axios.post(
                  "http://localhost:3000/auth/user/food-partner/register",
                  {
                    name: restaurantName,
                    contactName: ownerName,
                    email,
                    phone,
                    address,
                    password,
                  },
                  {
                    withCredentials: true,
                  },
                );
                navigate("/partner/dashboard");
                console.log("Partner registration successful!");
              } catch (error) {
                console.log("STATUS:", error.response?.status);
                console.log("DATA:", error.response?.data);
              }
            }}
          >
            {/* Restaurant Name Field */}
            <div className="form-group">
              <label htmlFor="restaurant-name">Restaurant Name</label>
              <input
                type="text"
                id="restaurant-name"
                name="restaurant-name"
                placeholder="Your Restaurant Name"
                required
              />
            </div>

            {/* Owner Name Field */}
            <div className="form-group">
              <label htmlFor="owner-name">Owner Full Name</label>
              <input
                type="text"
                id="owner-name"
                name="owner-name"
                placeholder="Madhav Sharma"
                required
              />
            </div>

            {/* Email Field */}
            <div className="form-group">
              <label htmlFor="email">Business Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="contact@restaurant.com"
                required
              />
            </div>

            {/* Phone Number Field */}
            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="+919123XXXX4"
                required
              />
            </div>

            {/* Address Field */}
            <div className="form-group">
              <label htmlFor="address">Restaurant Address</label>
              <input
                type="text"
                id="address"
                name="address"
                placeholder="123 Main Street, City, State, ZIP"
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
                placeholder="At least 8 characters"
                required
              />
              <div className="helper-text">
                Must contain uppercase, lowercase, and numbers
              </div>
            </div>

            {/* Agreement Checkbox */}
            <div
              className="checkbox-group"
              style={{ marginBottom: "var(--spacing-lg)" }}
            >
              <div className="checkbox-wrapper">
                <input
                  type="checkbox"
                  id="agreement"
                  name="agreement"
                  required
                />
                <label htmlFor="agreement" className="checkbox-label">
                  I agree to the{" "}
                  <Link
                    to={"/partner/agreement"}
                    style={{
                      color: "var(--accent-color)",
                      textDecoration: "none",
                    }}
                  >
                    Partnership Agreement
                  </Link>{" "}
                  and{" "}
                  <Link
                    to={"/partner/agreement"}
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
              Create Partner Account
            </button>
          </form>

          {/* Divider */}
          <div className="form-divider">
            <span className="form-divider-text">Or connect with</span>
          </div>

          {/* Social Registration */}
          <div className="social-buttons">
            <button className="btn-social">
              <span>Google</span>
            </button>
          </div>

          {/* Login Link */}
          <div className="auth-link">
            Already registered? <Link to="/partner/login">Sign in here</Link>
          </div>

          {/* Customer Link */}
          <div className="auth-link" style={{ marginTop: "var(--spacing-md)" }}>
            Looking to order food? <Link to="/user/login">Order here</Link>
          </div>

          {/* Support Link */}
          <div
            className="auth-link"
            style={{
              marginTop: "var(--spacing-md)",
              fontSize: "var(--font-size-xs)",
            }}
          >
            Questions about partnership?{" "}
            <Link to={'/user/contact'} style={{ color: "var(--text-secondary)" }}>
              Get in touch
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
