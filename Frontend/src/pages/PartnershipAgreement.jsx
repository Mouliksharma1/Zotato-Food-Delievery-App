import  { useState, useEffect } from "react";

const PartnershipAgreement = () => {
  // State to track dark mode dynamically based on user machine preference
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check initial preference
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    setIsDark(mediaQuery.matches);

    // Listen for changes in real-time
    const listener = (e) => setIsDark(e.matches);
    mediaQuery.addEventListener("change", listener);

    return () => mediaQuery.removeEventListener("change", listener);
  }, []);

  // Centralized theme configuration matching the Zotato design language
  const theme = {
    primaryRed: "#ef4444",      // Signature Zotato Red
    primaryRedHover: "#dc2626", // Darker red variant
    bgPage: isDark ? "#0a0a0a" : "#f8fafc",
    bgCard: isDark ? "#121212" : "#ffffff",
    textMain: isDark ? "#f3f4f6" : "#1e293b",
    textMuted: isDark ? "#9ca3af" : "#64748b",
    borderColor: isDark ? "#262626" : "#e2e8f0",
    shadow: isDark 
      ? "0 10px 30px -3px rgba(0, 0, 0, 0.7)" 
      : "0 10px 30px -3px rgba(0, 0, 0, 0.05)",
  };

  const sections = [
    { title: "1. Partnership Scope", content: "Restaurant partners may list food products, modify menu data, and receive customer orders through the Zotato platform ecosystem." },
    { title: "2. Food Quality & Compliance", content: "Partners must maintain peak hygiene levels, adhere strictly to local food safety standards, and comply with all applicable regional and national culinary regulations." },
    { title: "3. Menu & Pricing", content: "Partners are fully responsible for keeping menu descriptions, accurate pricing, and live item availability up to date on the vendor dashboard." },
    { title: "4. Order Fulfillment", content: "Restaurants agree to prepare, properly package, and fulfill incoming orders within reasonable timelines while preserving strict service quality standards." },
    { title: "5. Payments & Fees", content: "Zotato reserves the right to deduct pre-agreed marketplace service fees, commissions, or processing fees before transferring net partner earnings." },
    { title: "6. Termination", content: "Either party may terminate this partnership agreement at any time with prior written notice. Zotato reserves immediate rights to suspend accounts violating platform policies." },
    { title: "7. Liability", content: "Restaurant partners remain solely liable for the preparation, quality, and legal safety of the food products they sell, alongside any consumer claims arising from fulfillment." },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: theme.bgPage,
        color: theme.textMain,
        padding: "30px 24px",
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
        transition: "background-color 0.3s ease, color 0.3s ease",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          maxWidth: "800px",
          width: "100%",
          backgroundColor: theme.bgCard,
          padding: "48px",
          borderRadius: "24px",
          boxShadow: theme.shadow,
          border: `1px solid ${theme.borderColor}`,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Sleek top accent line */}
        <div 
          style={{ 
            position: "absolute", 
            top: 0, 
            left: 0, 
            right: 0, 
            height: "6px", 
            backgroundColor: theme.primaryRed 
          }} 
        />

        {/* Header Section */}
        <header style={{ marginBottom: "40px", borderBottom: `1px solid ${theme.borderColor}`, paddingBottom: "24px" }}>
          <h1
            style={{
              color: theme.primaryRed,
              marginBottom: "12px",
              fontSize: "2.5rem",
              fontWeight: "800",
              letterSpacing: "-0.025em",
            }}
          >
            Zotato
          </h1>
          <p style={{ fontSize: "1.1rem", color: theme.textMuted, lineHeight: "1.6" }}>
            Merchant & Restaurant Partnership Agreement
          </p>
          <p style={{ fontSize: "0.9rem", color: theme.textMuted, marginTop: "8px" }}>
            This legal document outlines and governs the strategic operational relationship between Zotato and its onboarded restaurant partners. Please review our service guidelines carefully.
          </p>
        </header>

        {/* Dynamic Agreement Sections */}
        <main style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
          {sections.map((section, index) => (
            <section key={index}>
              <h2
                style={{
                  color: theme.textMain,
                  fontSize: "1.25rem",
                  fontWeight: "600",
                  marginBottom: "10px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px"
                }}
              >
                <span style={{ color: theme.primaryRed }}>■</span> {section.title}
              </h2>
              <p style={{ color: theme.textMuted, lineHeight: "1.7", fontSize: "1rem" }}>
                {section.content}
              </p>
            </section>
          ))}
        </main>

        {/* Footer Contact Section */}
        <footer
          style={{
            marginTop: "48px",
            paddingTop: "32px",
            borderTop: `1px solid ${theme.borderColor}`,
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          <h3 style={{ fontSize: "1.1rem", fontWeight: "600" }}>8. Merchant Support & Inquiries</h3>
          <p style={{ color: theme.textMuted, fontSize: "0.95rem" }}>
            Have questions regarding your commission rates, account setup, or terms? Get in touch with our partner relations desk:
          </p>
          <a
            href="mailto:mouliksharma618@gmail.com"
            style={{
              color: theme.primaryRed,
              fontWeight: "600",
              textDecoration: "none",
              fontSize: "1rem",
              width: "fit-content",
              transition: "color 0.2s ease",
            }}
            onMouseOver={(e) => (e.target.style.color = theme.primaryRedHover)}
            onMouseOut={(e) => (e.target.style.color = theme.primaryRed)}
          >
            mouliksharma618@gmail.com
          </a>
        </footer>
      </div>
    </div>
  );
};

export default PartnershipAgreement;