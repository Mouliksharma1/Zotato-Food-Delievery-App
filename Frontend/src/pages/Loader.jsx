import { useEffect, useState } from "react";
import "../../Loader.css";

export default function Loader({ label = "Loading", subtext = "Please wait..." }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const step = prev < 70 ? Math.random() * 4 + 1 : Math.random() * 1.5;
        return Math.min(prev + step, 100);
      });
    }, 120);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loader-wrapper">

      {/* Corner accents */}
      <div className="corner corner-tl" />
      <div className="corner corner-tr" />
      <div className="corner corner-bl" />
      <div className="corner corner-br" />

      {/* Spinner */}
      <div className="spinner-container">
        <div className="ring ring-outer" />
        <div className="ring ring-mid" />
        <div className="ring ring-inner" />
        <div className="ring-dot" />
      </div>

      {/* Text */}
      <p className="loader-label">{label}</p>
      <p className="loader-subtext">{subtext}</p>

      {/* Progress */}
      <div className="progress-bar-track">
        <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
      </div>
      <p className="progress-percentage">{Math.floor(progress)}%</p>

    </div>
  );
}
