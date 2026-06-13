import  { useState, useEffect } from "react";

const TermsAndConditions = () => {
  // State to track dark mode dynamically
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check initial preference
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    setIsDark(mediaQuery.matches);

    // Listen for changes in user machine preference
    const listener = (e) => setIsDark(e.matches);
    mediaQuery.addEventListener("change", listener);

    return () => mediaQuery.removeEventListener("change", listener);
  }, []);

  // Centralized theme configuration (Easy to change colors here!)
  const theme = {
    primaryRed: "#ef4444",      // The signature Zotato Red
    primaryRedHover: "#dc2626", // Slightly darker red for links/interactive elements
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
    { title: "1. Use of Platform", content: "Users may browse, order food, and access services through Zotato for lawful purposes only. Any unauthorized use or disruption of our services is strictly prohibited." },
    { title: "2. User Accounts", content: "You are solely responsible for maintaining the security of your account credentials and password. Zotato cannot and will not be liable for any loss or damage arising from your failure to comply with this security obligation." },
    { title: "3. Orders & Payments", content: "All orders placed through the platform are subject to restaurant availability, delivery capacity, confirmation, and successful real-time payment processing." },
    { title: "4. Cancellations & Refunds", content: "Refunds and cancellations are governed strictly according to Zotato's standard refund policies alongside applicable local consumer protection laws." },
    { title: "5. Limitation of Liability", content: "Zotato operates as a platform and shall not be held responsible for delays, service interruptions, food quality issues, or mishaps arising directly from third-party vendors, partner restaurants, or independent delivery fleets." },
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
            Terms & Conditions
          </p>
          <p style={{ fontSize: "0.9rem", color: theme.textMuted, marginTop: "8px" }}>
            Welcome to Zotato. By accessing or using our platform, you agree to comply with and be bound by the following Terms and Conditions. Please read them carefully.
          </p>
        </header>

        {/* Dynamic Legal Sections */}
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
          <h3 style={{ fontSize: "1.1rem", fontWeight: "600" }}>6. Contact Support</h3>
          <p style={{ color: theme.textMuted, fontSize: "0.95rem" }}>
            If you have any questions regarding these Terms, feel free to reach out to our legal compliance team at:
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

export default TermsAndConditions;