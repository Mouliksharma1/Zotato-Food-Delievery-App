import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const OtpLoginPage = () => {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isDark, setIsDark] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    setIsDark(media.matches);

    const handler = (e) => setIsDark(e.matches);

    media.addEventListener("change", handler);

    return () => media.removeEventListener("change", handler);
  }, []);

  const theme = {
    bg: isDark ? "#0f0f0f" : "#f5f5f5",
    card: isDark ? "#1a1a1a" : "#ffffff",
    text: isDark ? "#ffffff" : "#111111",
    subText: isDark ? "#aaaaaa" : "#555555",
    border: isDark ? "#333333" : "#dddddd",
    red: "#e50914",
  };

  // SEND OTP
  const sendOtp = async () => {
    if (!email.trim()) {
      return alert("Enter email first");
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:3000/auth/user/forgetpassword",
        {
          email,
        }
      );

      console.log(res.data);

      setShowModal(true);

      alert("OTP sent successfully");
    } catch (err) {
      console.log(err);

      alert(
        err.response?.data?.message ||
          "Failed to send OTP"
      );
    } finally {
      setLoading(false);
    }
  };

  // VERIFY OTP
  const verifyOtp = async () => {
    if (!otp.trim()) {
      return alert("Enter OTP");
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:3000/auth/user/verifyotp",
        {
          email,
          otp,
        },
        {
          withCredentials: true,
        }
      );


      // Save User
      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      // Save Token
      localStorage.setItem(
        "token",
        res.data.token
      );

      alert(res.data.message);

      setShowModal(false);

      navigate("/user/home");
    } catch (err) {
      console.log(err);

      alert(
        err.response?.data?.message ||
          "OTP verification failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: theme.bg,
        fontFamily: "Arial, sans-serif",
        padding: "20px",
      }}
    >
      {/* CARD */}
      <div
        style={{
          width: "400px",
          background: theme.card,
          border: `1px solid ${theme.border}`,
          borderRadius: "16px",
          padding: "30px",
          boxShadow: isDark
            ? "0 0 40px rgba(229,9,20,0.15)"
            : "0 10px 40px rgba(0,0,0,0.1)",
        }}
      >
        <h2
          style={{
            color: theme.text,
            textAlign: "center",
            marginBottom: "10px",
          }}
        >
          Login With OTP
        </h2>

        <p
          style={{
            color: theme.subText,
            textAlign: "center",
            marginBottom: "20px",
          }}
        >
          Enter your email and receive a secure OTP
        </p>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "10px",
            border: `1px solid ${theme.border}`,
            background: isDark ? "#111" : "#fafafa",
            color: theme.text,
            outline: "none",
            boxSizing: "border-box",
          }}
        />

        <button
          onClick={sendOtp}
          disabled={loading}
          style={{
            width: "100%",
            marginTop: "15px",
            padding: "12px",
            border: "none",
            borderRadius: "10px",
            background: theme.red,
            color: "#fff",
            fontWeight: "bold",
            cursor: "pointer",
            opacity: loading ? 0.7 : 1,
          }}
        >
          {loading ? "Sending OTP..." : "Get OTP"}
        </button>
      </div>

      {/* OTP MODAL */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.75)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            backdropFilter: "blur(4px)",
          }}
        >
          <div
            style={{
              width: "350px",
              background: theme.card,
              border: `1px solid ${theme.border}`,
              borderRadius: "16px",
              padding: "25px",
              boxShadow: "0 0 30px rgba(0,0,0,0.4)",
            }}
          >
            <h3
              style={{
                color: theme.text,
                textAlign: "center",
                marginBottom: "10px",
              }}
            >
              Verify OTP
            </h3>

            <p
              style={{
                color: theme.subText,
                textAlign: "center",
                fontSize: "13px",
              }}
            >
              Enter the OTP sent to
              <br />
              <b>{email}</b>
            </p>

            <input
              type="text"
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter OTP"
              style={{
                width: "100%",
                marginTop: "15px",
                padding: "12px",
                borderRadius: "10px",
                border: `1px solid ${theme.border}`,
                background: isDark ? "#111" : "#fafafa",
                color: theme.text,
                textAlign: "center",
                letterSpacing: "6px",
                fontSize: "20px",
                outline: "none",
                boxSizing: "border-box",
              }}
            />

            <button
              onClick={verifyOtp}
              disabled={loading}
              style={{
                width: "100%",
                marginTop: "15px",
                padding: "12px",
                border: "none",
                borderRadius: "10px",
                background: theme.red,
                color: "#fff",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>

            <button
              onClick={() => {
                setShowModal(false);
                setOtp("");
              }}
              style={{
                width: "100%",
                marginTop: "10px",
                padding: "12px",
                borderRadius: "10px",
                border: `1px solid ${theme.border}`,
                background: "transparent",
                color: theme.subText,
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default OtpLoginPage;