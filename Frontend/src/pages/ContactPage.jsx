import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../style/ContactPage.css";

const ContactPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [complain, setComplain] = useState("");

  // Dynamic system theme configuration preference tracker
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    setIsDark(mediaQuery.matches);

    const listener = (e) => setIsDark(e.matches);
    mediaQuery.addEventListener("change", listener);
    return () => mediaQuery.removeEventListener("change", listener);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:3000/api/contact/",
        {
          name,
          email,
          phone,
          complain,
        },
        {
          withCredentials: true,
        },
      );

      console.log("Complaint Created Successfully:", response.data);
      alert("Complaint submitted successfully!");

      setName("");
      setEmail("");
      setPhone("");
      setComplain("");
    } catch (err) {
      console.error("Error submitting complaint:", err);
      alert("Failed to submit complaint.");
    }
  };

  // Enforcing smooth variable passing to bridge with your sheet
  const themeVars = {
    "--bg-page": isDark ? "#0a0a0a" : "#f8fafc",
    "--bg-card": isDark ? "#121212" : "#ffffff",
    "--input-bg": isDark ? "#1a1a1a" : "#ffffff",
    "--border-color": isDark ? "#262626" : "#e2e8f0",
    "--glow-opacity": isDark ? "0.15" : "0.05",
  };

  // Explicitly handles the font color shift to fix readability instantly
  const fontColor = isDark ? "#ffffff" : "#111111";
  const mutedFontColor = isDark ? "#9ca3af" : "#555555";

  return (
    <div
      className="contact-page"
      style={{
        ...themeVars,
        backgroundColor: isDark ? "#0a0a0a" : "#f8fafc",
        color: fontColor,
        boxSizing: "border-box",
      }}
    >
      {/* Dynamic override injection optimized for both small and extra-large viewports */}
      <style>{`
        .contact-page {
          display: flex !important;
          justify-content: center !important;
          align-items: center !important;
          min-height: 100vh !important;
          padding: 40px 16px !important;
          box-sizing: border-box !important;
        }
        .contact-card {
          width: 100% !important;
          max-width: 580px !important; /* Perfect sweet-spot container max-width */
          box-sizing: border-box !important;
          margin: 0 auto !important;
        }
        .input-group input, .input-group textarea {
          width: 100% !important;
          box-sizing: border-box !important;
        }
        
        /* Large and Ultra-wide Displays Optimize */
        @media (min-width: 1400px) {
          .contact-page {
            padding: 80px 24px !important;
          }
          .contact-card {
            max-width: 640px !important; /* Gives breathing room without blowing up structural layouts */
            padding: 56px !important;
          }
        }

        /* Mobile Adjustments (Preserved from before) */
        @media (max-width: 480px) {
          .contact-card {
            padding: 24px 16px !important;
          }
          .contact-subtitle {
            font-size: 1.5rem !important;
          }
        }
      `}</style>

      <div
        className="red-glow top-glow"
        style={{ opacity: isDark ? 0.15 : 0.05 }}
      ></div>
      <div
        className="red-glow bottom-glow"
        style={{ opacity: isDark ? 0.15 : 0.05 }}
      ></div>

      <div
        className="contact-card"
        style={{
          backgroundColor: isDark ? "#121212" : "#ffffff",
          borderColor: isDark ? "#262626" : "#e2e8f0",
        }}
      >
        <div className="contact-header">
          <h2 style={{ color: fontColor }} className="contact-subtitle">
            SUPPORT CENTER
          </h2>
          <p
            className="contact-description"
            style={{
              color: mutedFontColor,
              textAlign: "left",
              marginTop: "10px",
            }}
          >
            Report issues, submit complaints, or contact our support team.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="contact-form">
          <div className="input-group">
            <label style={{ color: fontColor }}>NAME</label>
            <input
              type="text"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              required
              style={{
                backgroundColor: isDark ? "#1a1a1a" : "#ffffff",
                color: fontColor,
                borderColor: isDark ? "#262626" : "#e2e8f0",
              }}
            />
          </div>

          <div className="input-group">
            <label style={{ color: fontColor }}>EMAIL</label>
            <input
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              style={{
                backgroundColor: isDark ? "#1a1a1a" : "#ffffff",
                color: fontColor,
                borderColor: isDark ? "#262626" : "#e2e8f0",
              }}
            />
          </div>

          <div className="input-group">
            <label style={{ color: fontColor }}>PHONE</label>
            <input
              type="tel"
              name="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter your phone number"
              required
              style={{
                backgroundColor: isDark ? "#1a1a1a" : "#ffffff",
                color: fontColor,
                borderColor: isDark ? "#262626" : "#e2e8f0",
              }}
            />
          </div>

          <div className="input-group">
            <label style={{ color: fontColor }}>COMPLAINT</label>
            <textarea
              rows="6"
              name="complain"
              value={complain}
              onChange={(e) => setComplain(e.target.value)}
              placeholder="Describe your issue..."
              required
              style={{
                backgroundColor: isDark ? "#1a1a1a" : "#ffffff",
                color: fontColor,
                borderColor: isDark ? "#262626" : "#e2e8f0",
              }}
            ></textarea>
          </div>

          <button type="submit" className="submit-btn">
            SUBMIT COMPLAINT
          </button>
        </form>

        <div className="back-home">
          <Link to="/" style={{ color: mutedFontColor }}>
            ← BACK TO HOMEPAGE
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
