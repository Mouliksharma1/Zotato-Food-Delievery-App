import  { useState } from "react";

const LuckyDraw = () => {
  const [name, setName] = useState("");
  const [participants, setParticipants] = useState([]);
  const [winner, setWinner] = useState("");
  const [isDrawing, setIsDrawing] = useState(false);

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

  const addParticipant = () => {
    if (!name.trim()) return;

    setParticipants([...participants, name.trim()]);
    setName("");
  };

  const removeParticipant = (index) => {
    setParticipants(participants.filter((_, i) => i !== index));
  };

  const startLuckyDraw = () => {
    if (participants.length < 2) return;

    setIsDrawing(true);
    setWinner("");

    let count = 0;

    const interval = setInterval(() => {
      const randomName =
        participants[Math.floor(Math.random() * participants.length)];

      setWinner(randomName);

      count++;

      if (count > 25) {
        clearInterval(interval);

        const finalWinner =
          participants[Math.floor(Math.random() * participants.length)];

        setWinner(finalWinner);
        setIsDrawing(false);
      }
    }, 100);
  };

  const resetGame = () => {
    setName("");
    setParticipants([]);
    setWinner("");
    setIsDrawing(false);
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
                fontSize: "clamp(1.8rem, 5vw, 2.8rem)",
                fontWeight: "900",
                marginBottom: "8px",
              }}
            >
              🎰 Lucky Draw
            </h1>

            <p
              style={{
                color: colors.subText,
              }}
            >
              One winner. Everyone else gets emotional damage 💀
            </p>
          </div>

          {/* Input */}
          <div
            style={{
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
              marginBottom: "20px",
            }}
          >
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") addParticipant();
              }}
              placeholder="Enter participant name..."
              style={{
                flex: 1,
                minWidth: "220px",
                padding: "14px",
                borderRadius: "14px",
                border: `1px solid ${colors.border}`,
                background: colors.card,
                color: colors.text,
                outline: "none",
                fontSize: "15px",
              }}
            />

            <button
              onClick={addParticipant}
              style={{
                minWidth: "100px",
                padding: "14px 20px",
                borderRadius: "14px",
                border: "none",
                background: colors.primary,
                color: "white",
                cursor: "pointer",
                fontWeight: "700",
                boxShadow: "0 10px 25px rgba(223,45,45,.25)",
              }}
            >
              Add
            </button>
          </div>

          {/* Participants */}
          <div>
            {participants.map((person, index) => (
              <div
                key={index}
                style={{
                  background: colors.card,
                  border: `1px solid ${colors.border}`,
                  borderRadius: "16px",
                  padding: "14px",
                  marginBottom: "10px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    maxWidth: "80%",
                  }}
                >
                  🎟️ {person}
                </span>

                <button
                  onClick={() => removeParticipant(index)}
                  style={{
                    border: "none",
                    background: "transparent",
                    cursor: "pointer",
                    fontSize: "18px",
                  }}
                >
                  ❌
                </button>
              </div>
            ))}
          </div>

          {/* Draw Button */}
          {participants.length > 1 && (
            <button
              onClick={startLuckyDraw}
              disabled={isDrawing}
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
              {isDrawing
                ? "🎰 Drawing Winner..."
                : "🏆 Start Lucky Draw"}
            </button>
          )}

          {/* Winner */}
          {winner && (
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
                🏆
              </div>

              <h2
                style={{
                  marginTop: "10px",
                  color: colors.subText,
                }}
              >
                Lucky Winner
              </h2>

              <h1
                style={{
                  color: colors.primary,
                  fontSize: "clamp(2rem, 8vw, 4rem)",
                  fontWeight: "900",
                  marginTop: "10px",
                  wordBreak: "break-word",
                }}
              >
                {winner}
              </h1>

              {!isDrawing && (
                <p
                  style={{
                    marginTop: "12px",
                    color: colors.subText,
                  }}
                >
                  Congratulations! 🎉
                </p>
              )}
            </div>
          )}

          {/* Stats */}
          <div
            style={{
              marginTop: "20px",
              background: colors.card,
              border: `1px solid ${colors.border}`,
              borderRadius: "16px",
              padding: "15px",
              textAlign: "center",
            }}
          >
            <span
              style={{
                color: colors.subText,
              }}
            >
              Total Participants: {participants.length}
            </span>
          </div>

          {/* Reset */}
          <button
            onClick={resetGame}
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
            Reset Draw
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

export default LuckyDraw;