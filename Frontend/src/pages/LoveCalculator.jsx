import  { useState } from "react";

const LoveCalculator = () => {
  const [yourName, setYourName] = useState("");
  const [partnerName, setPartnerName] = useState("");
  const [percentage, setPercentage] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const isDark =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;

  const colors = {
    bg: isDark ? "#0f0f0f" : "#f5f5f5",
    card: isDark ? "#181818" : "#ffffff",
    text: isDark ? "#ffffff" : "#111111",
    subText: isDark ? "#9ca3af" : "#6b7280",
    border: isDark ? "#2a2a2a" : "#e5e7eb",
    primary: "#df2d2d",
  };

  const calculateLove = () => {
    if (!yourName.trim() || !partnerName.trim()) return;

    setIsCalculating(true);
    setPercentage(0);

    const finalPercentage = Math.floor(Math.random() * 41) + 60;

    let current = 0;

    const interval = setInterval(() => {
      current += 2;

      if (current >= finalPercentage) {
        clearInterval(interval);
        setPercentage(finalPercentage);
        setIsCalculating(false);
      } else {
        setPercentage(current);
      }
    }, 30);
  };

  const resetCalculator = () => {
    setYourName("");
    setPartnerName("");
    setPercentage(null);
    setIsCalculating(false);
  };

  const getMessage = () => {
    if (percentage >= 95) return "Soulmates 💍";
    if (percentage >= 85) return "Perfect Match ❤️";
    if (percentage >= 75) return "Looking Good 😍";
    if (percentage >= 65) return "Potential Couple 😉";
    return "Friend Zone 💀";
  };

  return (
    <>
      <div
        style={{
          minHeight: "100vh",
          background: colors.bg,
          color: colors.text,
          padding: "20px",
          display: "flex",
          justifyContent: "center",
          transition: "0.3s",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "700px",
          }}
        >
          {/* Header */}
          <div
            style={{
              textAlign: "center",
              marginBottom: "30px",
            }}
          >
            <h1
              style={{
                fontSize: "clamp(2rem, 5vw, 3rem)",
                fontWeight: "900",
                marginBottom: "8px",
              }}
            >
              ❤️ Love Calculator
            </h1>

            <p
              style={{
                color: colors.subText,
              }}
            >
              Scientifically inaccurate since forever 😎
            </p>
          </div>

          {/* Inputs */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <input
              value={yourName}
              onChange={(e) => setYourName(e.target.value)}
              placeholder="Your Name"
              style={{
                padding: "14px",
                borderRadius: "14px",
                border: `1px solid ${colors.border}`,
                background: colors.card,
                color: colors.text,
                outline: "none",
                fontSize: "15px",
              }}
            />

            <input
              value={partnerName}
              onChange={(e) => setPartnerName(e.target.value)}
              placeholder="Partner's Name"
              style={{
                padding: "14px",
                borderRadius: "14px",
                border: `1px solid ${colors.border}`,
                background: colors.card,
                color: colors.text,
                outline: "none",
                fontSize: "15px",
              }}
            />
          </div>

          {/* Button */}
          <button
            onClick={calculateLove}
            disabled={isCalculating}
            style={{
              width: "100%",
              marginTop: "20px",
              padding: "16px",
              borderRadius: "16px",
              border: "none",
              background: colors.primary,
              color: "white",
              fontSize: "18px",
              fontWeight: "800",
              cursor: "pointer",
              boxShadow: "0 12px 30px rgba(223,45,45,.35)",
            }}
          >
            {isCalculating
              ? "❤️ Calculating..."
              : "💕 Check Compatibility"}
          </button>

          {/* Result */}
          {percentage !== null && (
            <div
              style={{
                marginTop: "30px",
                background: colors.card,
                border: `2px solid ${colors.primary}`,
                borderRadius: "24px",
                padding: "30px",
                textAlign: "center",
                animation: "winnerGlow 2s infinite alternate",
              }}
            >
              <div
                style={{
                  fontSize: "clamp(3rem, 10vw, 5rem)",
                }}
              >
                ❤️
              </div>

              <h1
                style={{
                  color: colors.primary,
                  fontSize: "clamp(3rem, 12vw, 5rem)",
                  fontWeight: "900",
                  marginTop: "10px",
                }}
              >
                {percentage}%
              </h1>

              {/* Progress Bar */}
              <div
                style={{
                  width: "100%",
                  height: "14px",
                  background: colors.border,
                  borderRadius: "999px",
                  overflow: "hidden",
                  marginTop: "20px",
                }}
              >
                <div
                  style={{
                    width: `${percentage}%`,
                    height: "100%",
                    background: colors.primary,
                    transition: "0.4s",
                  }}
                />
              </div>

              <h2
                style={{
                  marginTop: "20px",
                  color: colors.primary,
                }}
              >
                {getMessage()}
              </h2>

              <p
                style={{
                  marginTop: "10px",
                  color: colors.subText,
                }}
              >
                {yourName} ❤️ {partnerName}
              </p>
            </div>
          )}

          {/* Reset */}
          <button
            onClick={resetCalculator}
            style={{
              width: "100%",
              marginTop: "20px",
              padding: "14px",
              borderRadius: "14px",
              border: `1px solid ${colors.border}`,
              background: "transparent",
              color: colors.text,
              cursor: "pointer",
            }}
          >
            Reset Calculator
          </button>
        </div>
      </div>

      <style>
        {`
          @keyframes winnerGlow {
            from {
              box-shadow: 0 0 20px rgba(223,45,45,.2);
            }
            to {
              box-shadow: 0 0 50px rgba(223,45,45,.5);
            }
          }

          button {
            transition: all .25s ease;
          }

          button:hover {
            transform: translateY(-2px);
          }

          input:focus {
            border-color: #df2d2d !important;
            box-shadow: 0 0 0 3px rgba(223,45,45,.15);
          }
        `}
      </style>
    </>
  );
};

export default LoveCalculator;