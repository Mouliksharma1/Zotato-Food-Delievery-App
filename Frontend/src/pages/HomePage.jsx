import { useState, useRef, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Card from "../components/Card";

const StarIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="#facc15" stroke="none">
    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
  </svg>
);

const FoodReel = ({ restaurant, isActive }) => {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(
    Math.floor(Math.random() * 900) + 100,
  );
  const [particles, setParticles] = useState([]);
  const animRef = useRef(null);

  const handleLike = () => {
    setLiked((prev) => {
      const next = !prev;
      setLikeCount((c) => (next ? c + 1 : c - 1));
      if (next) spawnParticles();
      return next;
    });
  };

  const spawnParticles = () => {
    const newP = Array.from({ length: 6 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 60 - 30,
      y: -(Math.random() * 60 + 20),
      opacity: 1,
    }));
    setParticles(newP);
    setTimeout(() => setParticles([]), 800);
  };

  const [animFrame, setAnimFrame] = useState(0);
  useEffect(() => {
    if (!isActive) return;
    const id = setInterval(() => setAnimFrame((f) => (f + 1) % 360), 50);
    return () => clearInterval(id);
  }, [isActive]);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <video
        src={restaurant.video}
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* Dark Gradient Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.1), transparent)",
          zIndex: 1,
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "absolute",
          bottom: 22,
          left: 20,
          right: 10,
          zIndex: 2,
        }}
      >
        <h2
          style={{
            color: "#fff",
            fontSize: 28,
            fontWeight: 700,
            marginBottom: 8,
          }}
        >
          {restaurant.name}
        </h2>

        <p
          style={{
            color: "#fff",
            fontSize: 15,
            lineHeight: 1.5,
          }}
        >
          {restaurant.description}
        </p>
      </div>
    </div>
  );
};

const HomePage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("home");
  const [userData, setUserData] = useState({});
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [currentReel, setCurrentReel] = useState(0);
  const [inputData, setinputData] = useState("");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [foodData, setfoodData] = useState([
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
      offer: "50% OFF",
      foodName: "Cheese Burger",
      restaurant: "Burger King",
      price: 199,
      isVeg: false,
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800",
      offer: "40% OFF",
      foodName: "Margherita Pizza",
      restaurant: "Pizza Hut",
      price: 299,
      isVeg: true,
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800",
      offer: "Buy 1 Get 1",
      foodName: "French Fries",
      restaurant: "McDonald's",
      price: 149,
      isVeg: true,
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=800",
      offer: "30% OFF",
      foodName: "Chicken Biryani",
      restaurant: "Biryani Blues",
      price: 349,
      isVeg: false,
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800",
      offer: "20% OFF",
      foodName: "Paneer Tikka",
      restaurant: "Spice Garden",
      price: 249,
      isVeg: true,
    },
  ]);
  const containerRef = useRef(null);
  const touchStartY = useRef(null);
  const settingsRef = useRef(null);
  const [restaurants, setRestaurants] = useState([]);

  // System Preference Listener Hooks
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    setIsDark(mediaQuery.matches);
    const listener = (e) => setIsDark(e.matches);
    mediaQuery.addEventListener("change", listener);
    return () => mediaQuery.removeEventListener("change", listener);
  }, []);

  // System Theme Properties Matrix mappings
  const theme = {
    primaryRed: "#df2d2d",
    bgContainer: isDark ? "#0a0a0a" : "#f8fafc",
    bgCard: isDark ? "#121212" : "#ffffff",
    bgPopup: isDark ? "#1a1a1a" : "#ffffff",
    textMain: isDark ? "#ffffff" : "#111111",
    textMuted: isDark ? "rgba(255,255,255,0.5)" : "rgba(17,17,17,0.6)",
    textInverse: isDark ? "#111111" : "#ffffff",
    borderColor: isDark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.08)",
    borderSecondary: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.05)",
    shadow: isDark ? "0 -8px 32px rgba(0,0,0,0.6)" : "0 8px 32px rgba(0,0,0,0.08)",
    inputBg: isDark ? "rgba(255,255,255,0.06)" : "#ffffff",
    inputTextColor: isDark ? "#ffffff" : "#374151",
    inputPlaceholder: isDark ? "#6b7280" : "#9ca3af",
    navBg: isDark ? "rgba(10,10,10,0.95)" : "rgba(255,255,255,0.95)",
    navTextUnselected: isDark ? "rgba(255,255,255,0.4)" : "rgba(17,17,17,0.4)",
  };

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/auth/user/getdata",
          { withCredentials: true }
        );
        setUserData(response.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchUserData();
  }, []);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/api/food/list-food",
          { withCredentials: true }
        );
        setfoodData(response.data.foods);
      } catch (err) {
        console.log(err);
      }
    };
    fetchUserData();
  }, []);

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/food/", {
          withCredentials: true,
        });
        setRestaurants(response.data.foods);
      } catch (err) {
        console.log(err);
      }
    };
    fetchFoods();
  }, []);

  const tabs = [
    { id: "home", label: "Home", icon: "🏠" },
    { id: "reels", label: "Reels", icon: "🎬" },
    { id: "food", label: "Food", icon: "🍽️" },
    { id: "settings", label: "Settings", icon: "⚙️" },
  ];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (settingsRef.current && !settingsRef.current.contains(e.target)) {
        setSettingsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleTabClick = (id) => {
    if (id === "settings") {
      setSettingsOpen((prev) => !prev);
      setActiveTab("settings");
    } else {
      setActiveTab(id);
      setSettingsOpen(false);
    }
  };

  const handleScroll = (e) => {
    const el = e.currentTarget;
    const idx = Math.round(el.scrollTop / el.clientHeight);
    setCurrentReel(idx);
  };

  const handleTouchStart = (e) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    if (touchStartY.current === null) return;
    const dy = touchStartY.current - e.changedTouches[0].clientY;
    if (Math.abs(dy) > 50) {
      setCurrentReel((prev) => {
        const next = dy > 0 ? prev + 1 : prev - 1;
        return Math.max(0, Math.min(restaurants.length - 1, next));
      });
    }
    touchStartY.current = null;
  };

  const renderContent = () => {
    if (activeTab === "home") {
      return (
        <div
          style={{
            height: "100%",
            background: theme.bgContainer,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 16,
            padding: 24,
            transition: "background 0.3s ease",
          }}
        >
          <div style={{ fontSize: 56 }}>🏠</div>
          <h2 style={{ color: theme.textMain, fontSize: 24, fontWeight: 700, margin: 0 }}>
            Welcome Back!
          </h2>
          <p style={{ color: theme.textMuted, fontSize: 14, textAlign: "center", margin: 0 }}>
            Discover amazing restaurants near you
          </p>
          <button
            onClick={() => setActiveTab("reels")}
            style={{
              marginTop: 8,
              padding: "12px 28px",
              backgroundColor: theme.primaryRed,
              border: "none",
              borderRadius: 24,
              color: "#fff",
              fontSize: 15,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Explore Food Reels
          </button>
        </div>
      );
    }

    if (activeTab === "reels") {
      return (
        <div
          ref={containerRef}
          onScroll={handleScroll}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          style={{
            height: "100%",
            overflowY: "scroll",
            scrollSnapType: "y mandatory",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            background: "#0a0a0a", // Reels player always forces dark space context globally
          }}
        >
          {restaurants.map((r, i) => (
            <div key={r._id} style={{ height: "100%", scrollSnapAlign: "start" }}>
              <FoodReel restaurant={r} isActive={i === currentReel} />
            </div>
          ))}
        </div>
      );
    }

    if (activeTab === "food") {
      return (
        <div
          style={{ 
            padding: "10px", 
            background: theme.bgContainer, 
            color: theme.textMain,
            transition: "background 0.3s ease, color 0.3s ease"
          }}
          className="h-screen overflow-y-auto p-2"
        >
          <div style={{ padding: "10px" }} className="Header">
            <p style={{ color: theme.textMain }} className="text-xl font-bold tracking-wider">
              Hello {userData?.userData?.fullName?.split(" ")[0]}!👋
            </p>
            <p style={{ color: isDark ? "rgba(255,255,255,0.4)" : "rgba(17,17,17,0.5)" }} className="text-sm font-light">
              {userData?.userData?.email}
            </p>
          </div>
          <div>
            <input
              onChange={(e) => setinputData(e.target.value)}
              value={inputData}
              style={{
                padding: "14px 16px",
                marginTop: "10px",
                backgroundColor: theme.inputBg,
                color: theme.inputTextColor,
                borderColor: theme.borderColor,
                borderRadius: "12px",
                width: "100%",
                boxSizing: "border-box",
                outline: "none",
                borderWidth: "1px",
                borderStyle: "solid",
              }}
              className="placeholder-styler"
              type="text"
              placeholder="Pizza, Burger, Fries..."
            />
          </div>
          <div
            style={{
              paddingTop: "20px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "20px",
              marginBottom: "40px",
            }}
          >
            {Array.isArray(foodData) ? (
              foodData
                .filter((item) =>
                  item.foodName?.toLowerCase().includes(inputData.toLowerCase())
                )
                .map((item) => (
                  <Card
                    key={item._id}
                    id={item._id}
                    image={item.image}
                    offer={item.offer}
                    foodName={item.foodName}
                    restaurant={item.restraunt}
                    price={item.price}
                    isVeg={item.option === "veg"}
                  />
                ))
            ) : (
              <p style={{ color: theme.textMuted }}>Loading items...</p>
            )}
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div
      style={{
        width: "100%",
        maxWidth: 420,
        height: "100vh",
        margin: "0 auto",
        background: theme.bgContainer,
        position: "relative",
        overflow: "hidden",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        transition: "background 0.3s ease",
      }}
    >
      {/* Main component render box */}
      <div style={{ height: "calc(100% - 68px)", position: "relative" }}>
        {renderContent()}
      </div>

      {/* Settings Action popup layer */}
      {settingsOpen && (
        <div
          ref={settingsRef}
          style={{
            position: "absolute",
            bottom: 80,
            right: 16,
            background: theme.bgPopup,
            border: `1px solid ${theme.borderColor}`,
            borderRadius: 16,
            overflow: "hidden",
            zIndex: 100,
            minWidth: 180,
            boxShadow: theme.shadow,
            animation: "slideUp 0.2s ease-out",
          }}
        >
          <button
            onClick={async () => {
              setSettingsOpen(false);
              try {
                await axios.get("http://localhost:3000/auth/user/logout", {
                  withCredentials: true,
                });
                navigate("/");
              } catch (err) {
                console.error(err);
              }
            }}
            style={{
              width: "100%",
              padding: "14px 20px",
              background: "none",
              border: "none",
              borderBottom: `1px solid ${theme.borderSecondary}`,
              color: theme.textMain,
              fontSize: 15,
              fontWeight: 500,
              cursor: "pointer",
              textAlign: "left",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <span>🚪</span> Log Out
          </button>
          <button
            onClick={() => {
              setSettingsOpen(false);
              setShowDeleteConfirm(true);
            }}
            style={{
              width: "100%",
              padding: "14px 20px",
              background: "none",
              border: "none",
              color: "#ef4444",
              fontSize: 15,
              fontWeight: 500,
              cursor: "pointer",
              textAlign: "left",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <span>🗑️</span> Delete Account
          </button>
        </div>
      )}

      {/* Account Deletion Confirmation Modal layout */}
      {showDeleteConfirm && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: isDark ? "rgba(0,0,0,0.8)" : "rgba(0,0,0,0.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 200,
            padding: 24,
            backdropFilter: "blur(4px)"
          }}
        >
          <div
            style={{
              background: theme.bgPopup,
              borderRadius: 20,
              padding: 24,
              border: `1px solid ${theme.borderColor}`,
              textAlign: "center",
              boxShadow: theme.shadow
            }}
          >
            <div style={{ fontSize: 40, marginBottom: 12 }}>⚠️</div>
            <h3 style={{ color: theme.textMain, fontSize: 18, fontWeight: 700, margin: "0 0 8px" }}>
              Delete Account?
            </h3>
            <p style={{ color: theme.textMuted, fontSize: 14, margin: "0 0 20px", lineHeight: "1.4" }}>
              This action cannot be undone. All your data will be permanently removed.
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                style={{
                  flex: 1,
                  padding: "12px",
                  background: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.05)",
                  border: "none",
                  borderRadius: 12,
                  color: theme.textMain,
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
              <button
                onClick={async () => {
                  setShowDeleteConfirm(false);
                  try {
                    await axios.post("http://localhost:3000/auth/user/delete", {}, { withCredentials: true });
                    navigate("/");
                  } catch (err) {
                    console.log(err);
                  }
                }}
                style={{
                  flex: 1,
                  padding: "12px",
                  background: "#ef4444",
                  border: "none",
                  borderRadius: 12,
                  color: "#fff",
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dynamic Persistent Bottom App Navbar panel */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 68,
          background: theme.navBg,
          backdropFilter: "blur(20px)",
          borderTop: `1px solid ${theme.borderColor}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-around",
          zIndex: 50,
          paddingBottom: 4,
          transition: "background 0.3s ease, border-color 0.3s ease",
        }}
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 4,
                padding: "8px 16px",
                borderRadius: 12,
                transition: "background 0.15s",
                position: "relative",
              }}
              aria-label={tab.label}
            >
              {isActive && (
                <div
                  style={{
                    position: "absolute",
                    top: -2,
                    width: 4,
                    height: 4,
                    borderRadius: "50%",
                    background: theme.primaryRed,
                  }}
                />
              )}
              <span
                style={{
                  fontSize: 22,
                  filter: isActive ? "drop-shadow(0 0 6px rgba(223,45,45,0.4))" : "none",
                  transform: isActive ? "scale(1.1)" : "scale(1)",
                  transition: "transform 0.2s, filter 0.2s",
                }}
              >
                {tab.icon}
              </span>
              <span
                style={{
                  fontSize: 10,
                  fontWeight: isActive ? 700 : 400,
                  color: isActive ? theme.primaryRed : theme.navTextUnselected,
                  letterSpacing: "0.3px",
                }}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        div::-webkit-scrollbar { display: none; }
        .placeholder-styler::placeholder {
          color: ${theme.inputPlaceholder} !important;
          opacity: 1;
        }
      `}</style>
    </div>
  );
};

export default HomePage;