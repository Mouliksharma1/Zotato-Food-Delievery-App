import  { useEffect, useState } from "react";

const ReactionSpeedTest = () => {
  const [gameState, setGameState] = useState("idle");
  const [startTime, setStartTime] = useState(null);
  const [reactionTime, setReactionTime] = useState(null);
  const [bestScore, setBestScore] = useState(null);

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
    success: "#22c55e",
  };

  const startGame = () => {
    setReactionTime(null);
    setGameState("waiting");

    const delay = Math.floor(Math.random() * 4000) + 2000;

    setTimeout(() => {
      setGameState("ready");
      setStartTime(Date.now());
    }, delay);
  };

  const handleClick = () => {
    if (gameState === "waiting") {
      setGameState("tooEarly");
      return;
    }

    if (gameState === "ready") {
      const time = Date.now() - startTime;

      setReactionTime(time);
      setGameState("finished");

      if (!bestScore || time < bestScore) {
        setBestScore(time);
      }
    }
  };

  const resetGame = () => {
    setGameState("idle");
    setReactionTime(null);
  };

  const getReactionMessage = () => {
    if (reactionTime <= 200) return "⚡ Lightning Fast!";
    if (reactionTime <= 300) return "🔥 Gamer Reflexes!";
    if (reactionTime <= 400) return "😎 Pretty Good!";
    if (reactionTime <= 500) return "🙂 Average Human";
    return "🐢 Grandma Could Beat You";
  };

  useEffect(() => {
    return () => {
      setGameState("idle");
    };
  }, []);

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
              }}
            >
              ⚡ Reaction Speed Test
            </h1>

            <p
              style={{
                color: colors.subText,
                marginTop: "10px",
              }}
            >
              Test your reflexes against Zotato 🚀
            </p>
          </div>

          {/* Game Area */}
          <div
            onClick={handleClick}
            style={{
              height: "350px",
              borderRadius: "24px",
              border: `2px solid ${colors.border}`,
              background:
                gameState === "ready"
                  ? colors.success
                  : gameState === "waiting"
                  ? "#df2d2d"
                  : colors.card,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              cursor:
                gameState === "waiting" || gameState === "ready"
                  ? "pointer"
                  : "default",
              textAlign: "center",
              padding: "20px",
              transition: "0.3s",
            }}
          >
            {gameState === "idle" && (
              <div>
                <h2>⚡ Ready?</h2>
                <p style={{ color: colors.subText }}>
                  Press Start and wait for green.
                </p>
              </div>
            )}

            {gameState === "waiting" && (
              <div>
                <h1>🛑 WAIT...</h1>
                <p>Don't click yet!</p>
              </div>
            )}

            {gameState === "ready" && (
              <div>
                <h1>🟢 CLICK NOW!</h1>
              </div>
            )}

            {gameState === "tooEarly" && (
              <div>
                <h1>😈 TOO EARLY!</h1>
                <p>You clicked before green appeared.</p>
              </div>
            )}

            {gameState === "finished" && (
              <div>
                <h1>{reactionTime} ms</h1>
                <p>{getReactionMessage()}</p>
              </div>
            )}
          </div>

          {/* Start Button */}
          {(gameState === "idle" ||
            gameState === "tooEarly" ||
            gameState === "finished") && (
            <button
              onClick={startGame}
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
              🚀 Start Test
            </button>
          )}

          {/* Score Card */}
          {reactionTime && (
            <div
              style={{
                marginTop: "25px",
                background: colors.card,
                border: `2px solid ${colors.primary}`,
                borderRadius: "24px",
                padding: "25px",
                textAlign: "center",
                animation: "winnerGlow 2s infinite alternate",
              }}
            >
              <h2>Your Score</h2>

              <h1
                style={{
                  color: colors.primary,
                  fontSize: "clamp(2rem, 8vw, 4rem)",
                  marginTop: "10px",
                }}
              >
                {reactionTime} ms
              </h1>

              <p
                style={{
                  color: colors.subText,
                  marginTop: "10px",
                }}
              >
                {getReactionMessage()}
              </p>

              {bestScore && (
                <p
                  style={{
                    marginTop: "15px",
                    fontWeight: "bold",
                  }}
                >
                  🏆 Best Score: {bestScore} ms
                </p>
              )}
            </div>
          )}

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
            Reset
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
        `}
      </style>
    </>
  );
};

export default ReactionSpeedTest;