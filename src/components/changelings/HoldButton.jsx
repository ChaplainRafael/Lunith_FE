import { useState, useRef } from "react";

const HoldButton = ({ onHold, holdTime = 2000 }) => {
  const [progress, setProgress] = useState(0);
  const timerRef = useRef(null);
  const startRef = useRef(null);

  const handleMouseDown = () => {
    startRef.current = Date.now();
    setProgress(0);

    timerRef.current = setInterval(() => {
      const elapsed = Date.now() - startRef.current;
      const pct = Math.min(elapsed / holdTime, 1);
      setProgress(pct);

      if (pct >= 1) {
        clearInterval(timerRef.current);
        onHold(); // Trigger action
      }
    }, 16); // roughly 60fps
  };

  const handleMouseUpOrLeave = () => {
    clearInterval(timerRef.current);
    setProgress(0); // reset if released early
  };

  return (
    <div
      style={{
        position: "relative",
        display: "inline-block",
        width: "250px",
        height: "60px",
        border: "2px solid #fff",
        overflow: "hidden",
        cursor: "pointer",
        userSelect: "none",
      }}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUpOrLeave}
      onMouseLeave={handleMouseUpOrLeave}
      onTouchStart={handleMouseDown}
      onTouchEnd={handleMouseUpOrLeave}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: `${progress * 100}%`,
          height: "100%",
          background: "linear-gradient(90deg, #ffffffff, #e9e9e9ff)",
          transition: progress === 1 ? "none" : "width 0.012s linear",
          zIndex: 0,
        }}
      />
      <span
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          fontSize: "1.5rem",
          color: "#fff",
          fontWeight: 600,
        }}
      >
        Hold 2 seconds
      </span>
    </div>
  );
};

export default HoldButton;
