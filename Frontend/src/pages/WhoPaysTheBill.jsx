import  { useState } from "react";

const WhoPaysTheBill = () => {
  const [name, setName] = useState("");
  const [people, setPeople] = useState([]);
  const [winner, setWinner] = useState("");
  const [isPicking, setIsPicking] = useState(false);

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

  const addPerson = () => {
    if (!name.trim()) return;

    setPeople([...people, name.trim()]);
    setName("");
  };

  const pickWinner = () => {
    if (people.length < 2) return;

    setIsPicking(true);
    setWinner("");

    let count = 0;

    const interval = setInterval(() => {
      const randomPerson = people[Math.floor(Math.random() * people.length)];

      setWinner(randomPerson);

      count++;

      if (count > 20) {
        clearInterval(interval);

        const finalWinner = people[Math.floor(Math.random() * people.length)];

        setWinner(finalWinner);
        setIsPicking(false);
      }
    }, 100);
  };

  const resetGame = () => {
    setName("");
    setPeople([]);
    setWinner("");
    setIsPicking(false);
  };

  const removePerson = (index) => {
    setPeople(people.filter((_, i) => i !== index));
  };

  return (
    <>
      <div
        style={{
          minHeight: "100vh",
          background: colors.bg,
          color: colors.text,
          padding: "20px",
          transition: "0.3s",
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
                fontSize: "clamp(1.8rem, 5vw, 2.5rem)",
                fontWeight: "800",
                marginBottom: "8px",
              }}
            >
              Who Pays The Bill?
            </h1>

            <p
              style={{
                color: colors.subText,
                fontSize: "15px",
              }}
            >
              Let Zotato decide who gets cooked today 💀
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
                if (e.key === "Enter") addPerson();
              }}
              placeholder="Enter friend's name..."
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
              onClick={addPerson}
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

          {/* People List */}
          <div>
            {people.map((person, index) => (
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
                  👤 {person}
                </span>

                <button
                  onClick={() => removePerson(index)}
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

          {/* Pick Button */}
          {people.length > 1 && (
            <button
              onClick={pickWinner}
              disabled={isPicking}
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
              {isPicking ? "🎰 Choosing..." : "🎲 Pick Who Pays"}
            </button>
          )}

          {/* Winner Card */}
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
                  fontSize: "clamp(2.5rem, 10vw, 4rem)",
                }}
              >
                💸
              </div>

              <h2
                style={{
                  marginTop: "10px",
                  color: colors.subText,
                }}
              >
                Bill Goes To
              </h2>

              <h1
                style={{
                  color: colors.primary,
                  fontSize: "clamp(2rem, 7vw, 3rem)",
                  fontWeight: "900",
                  marginTop: "10px",
                  wordBreak: "break-word",
                }}
              >
                {winner}
              </h1>

              {!isPicking && (
                <p
                  style={{
                    marginTop: "12px",
                    color: colors.subText,
                  }}
                >
                  Better luck next time 😂
                  <br />
                  Dont Blame Zotato 😜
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
            Reset Game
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
            transition: all 0.25s ease;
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

export default WhoPaysTheBill;
