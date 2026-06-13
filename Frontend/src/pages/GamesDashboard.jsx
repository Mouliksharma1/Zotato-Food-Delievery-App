import  { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const GamesDashboard = () => {
  const navigate = useNavigate();
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    setIsDark(mediaQuery.matches);
    const listener = (e) => setIsDark(e.matches);
    mediaQuery.addEventListener("change", listener);
    return () => mediaQuery.removeEventListener("change", listener);
  }, []);

  const theme = {
    primaryRed: "#ef4444",
    bgPage: isDark ? "#0a0a0a" : "#f8fafc",
    bgCard: isDark ? "#121212" : "#ffffff",
    textMain: isDark ? "#f3f4f6" : "#1e293b",
    textMuted: isDark ? "#9ca3af" : "#64748b",
    borderColor: isDark ? "#262626" : "#e2e8f0",
    shadow: isDark 
      ? "0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 10px 10px -5px rgba(0, 0, 0, 0.4)" 
      : "0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 10px 10px -5px rgba(0, 0, 0, 0.02)",
    cardHoverBg: isDark ? "#1a1a1a" : "#f1f5f9"
  };

  // Game data mapping exactly to your designated Route paths
  const games = [
    {
      title: "Who Pays the Bill?",
      description: "Settle the table debate. Spin and let fate pick who treats the squad tonight!",
      path: "/games/whopaysthebill",
      emoji: "💳",
      badge: "Group Fun"
    },
    {
      title: "Food Roulette",
      description: "Can't decide what to eat? Spin the wheel and let us choose your next meal.",
      path: "/games/foodroulette",
      emoji: "🍕",
      badge: "Decision Maker"
    },
    {
      title: "Love Calculator",
      description: "Are you and your partner a perfect culinary match? Check your food chemistry rating.",
      path: "/games/lovecalculator",
      emoji: "❤️",
      badge: "Just For Laughs"
    },
    {
      title: "Lucky Draw",
      description: "Feeling lucky? Draw a mystery card to reveal special Zotato discount codes.",
      path: "/games/luckydraw",
      emoji: "🎁",
      badge: "Win Rewards"
    },
    {
      title: "Reaction Speed Test",
      description: "Tap as fast as you can when the plate changes color to claim flash delivery perks!",
      path: "/games/reactionspeed",
      emoji: "⚡",
      badge: "Skill Game"
    }
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: theme.bgPage,
        color: theme.textMain,
        padding: "60px 24px",
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
        transition: "background-color 0.3s ease, color 0.3s ease",
        display: "flex",
        flexDirection: "column",
        alignItems: "center"
      }}
    >
      {/* Upper Brand Header */}
      <header style={{ textAlign: "center", marginBottom: "50px", maxWidth: "600px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginBottom: "12px" }}>
          <span style={{ color: theme.primaryRed, fontSize: "1.5rem", fontWeight: "800" }}>■</span>
          <span style={{ fontWeight: "800", fontSize: "1.2rem", letterSpacing: "2px", color: theme.primaryRed }}>ZOTATO PLAY</span>
        </div>
        <h1 style={{ fontSize: "2.5rem", fontWeight: "800", marginBottom: "16px", letterSpacing: "-0.025em" }}>
          The Foodie Arcade
        </h1>
        <p style={{ color: theme.textMuted, fontSize: "1.1rem", lineHeight: "1.6" }}>
          Play quick mini-games while you wait for your food, settle group bill arguments, or win exclusive dining rewards!
        </p>
      </header>

      {/* Dynamic Grid Layout */}
      <main
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "24px",
          width: "100%",
          maxWidth: "1100px"
        }}
      >
        {games.map((game, index) => (
          <div
            key={index}
            onClick={() => navigate(game.path)}
            style={{
              backgroundColor: theme.bgCard,
              border: `1px solid ${theme.borderColor}`,
              borderRadius: "20px",
              padding: "32px",
              boxShadow: theme.shadow,
              cursor: "pointer",
              transition: "transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              position: "relative",
              overflow: "hidden"
            }}
            // Native vanilla inline styling hooks for premium scaling mechanics
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-6px)";
              e.currentTarget.style.boxShadow = isDark 
                ? "0 25px 30px -5px rgba(0,0,0,0.8)" 
                : "0 25px 30px -5px rgba(239, 68, 68, 0.08)";
              e.currentTarget.style.borderColor = theme.primaryRed;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = theme.shadow;
              e.currentTarget.style.borderColor = theme.borderColor;
            }}
          >
            <div>
              {/* Badge & Emoji Metadata Line */}
              <div style={{ display: "flex", justifyContent: "between", alignItems: "center", marginBottom: "20px" }}>
                <span style={{ fontSize: "2.5rem" }}>{game.emoji}</span>
                <span 
                  style={{
                    marginLeft: "auto",
                    fontSize: "0.75rem",
                    fontWeight: "700",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    backgroundColor: isDark ? "rgba(239,68,68,0.15)" : "rgba(239,68,68,0.08)",
                    color: theme.primaryRed,
                    padding: "6px 12px",
                    borderRadius: "100px"
                  }}
                >
                  {game.badge}
                </span>
              </div>

              {/* Game Content Elements */}
              <h2 style={{ fontSize: "1.4rem", fontWeight: "700", marginBottom: "12px", color: theme.textMain }}>
                {game.title}
              </h2>
              <p style={{ color: theme.textMuted, fontSize: "0.95rem", lineHeight: "1.6", marginBottom: "24px" }}>
                {game.description}
              </p>
            </div>

            {/* Premium CTA Anchor Trigger */}
            <div 
              style={{ 
                display: "flex", 
                alignItems: "center", 
                gap: "6px", 
                color: theme.primaryRed, 
                fontWeight: "700",
                fontSize: "0.95rem"
              }}
            >
              <span>Launch Arena</span>
              <span style={{ transition: "transform 0.2s" }}>→</span>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
};

export default GamesDashboard;