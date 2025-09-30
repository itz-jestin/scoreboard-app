import React, { useEffect, useState } from "react";
import ScoreBoard from "./ScoreBoard";

function App() {
  const [history, setHistory] = useState(
    () => JSON.parse(localStorage.getItem("scoreHistory")) || []
  );
  const [showHistory, setShowHistory] = useState(false);
  const [resetAllSignal, setResetAllSignal] = useState(0);
  const [enlarged, setEnlarged] = useState(false);

  const addHistory = (entry) => {
    const time = new Date().toLocaleTimeString();
    const updated = [`${time} - ${entry}`, ...history];
    setHistory(updated);
    localStorage.setItem("scoreHistory", JSON.stringify(updated));
  };

  useEffect(() => {
    const handleFullscreen = (e) => {
      if (e.key === "2") {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen();
        } else {
          document.exitFullscreen();
        }
        setEnlarged((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleFullscreen);
    return () => window.removeEventListener("keydown", handleFullscreen);
  }, []);

  const resetAllTeams = () => {
    setResetAllSignal((n) => n + 1);
    setHistory([]);
    localStorage.removeItem("scoreHistory");
  };

  const colors = [
    "#FF6B01",
    "#2C3D73",
    "#6B3F69",
    "#6bb77b",
    "#F39F9F",
    "#a1a1a1ff",
  ];

  // 🔹 Inject CSS Keyframes for floating animation
  useEffect(() => {
    const styleSheet = document.styleSheets[0];
    const keyframes = `
      @keyframes float {
        0% { transform: translateY(100vh) scale(0.5); opacity: 0.4; }
        50% { opacity: 1; }
        100% { transform: translateY(-10vh) scale(1.2); opacity: 0; }
      }
    `;
    styleSheet.insertRule(keyframes, styleSheet.cssRules.length);
  }, []);

  return (
    <div style={styles.app}>
      <div style={styles.background}></div>

      {/* HEADER */}
      <header style={styles.header}>
        <div style={styles.logoTitle}>
          <img src="logo.png" alt="logo" style={styles.logo} />
          <div style={styles.title}>MGOCSM CCET BHILAI - scoreboard</div>
        </div>
        <button style={styles.historyBtn} onClick={() => setShowHistory(true)}>
          History
        </button>
      </header>

      {/* SCOREBOARDS */}
      <main style={styles.boardContainer}>
        {/* Animated background shapes */}
        <div style={styles.shapesWrapper}>
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              style={{
                ...styles.shape,
                left: `${Math.random() * 100}%`,
                width: `${20 + Math.random() * 40}px`,
                height: `${20 + Math.random() * 40}px`,
                borderRadius: Math.random() > 0.5 ? "50%" : "10%",
                animationDuration: `${10 + Math.random() * 10}s`,
                animationDelay: `${i * 2}s`,
              }}
            />
          ))}
        </div>

        {colors.map((color, index) => (
          <div
            key={index}
            style={{
              transition: "all 0.3s ease",
              transform: enlarged ? "scale(1.15)" : "scale(1)",
              zIndex: 2,
            }}
          >
            <ScoreBoard
              id={index}
              color={color}
              addHistory={addHistory}
              resetAllSignal={resetAllSignal}
            />
          </div>
        ))}
      </main>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <p style={styles.fullscreenNote}>
          Press '2' to toggle fullscreen & enlarge
        </p>
        CREATED BY JESTIN MONACHAN
      </footer>

      {/* History Modal */}
      {showHistory && (
        <div style={styles.modalBackdrop}>
          <div style={styles.modal}>
            <h2>Score Change History</h2>
            <div style={styles.historyList}>
              {history.length === 0 ? (
                <p>No changes yet.</p>
              ) : (
                history.map((item, i) => <p key={i}>{item}</p>)
              )}
            </div>
            <button onClick={resetAllTeams} style={styles.resetAllBtn}>
              Reset All Teams
            </button>
            <button
              onClick={() => setShowHistory(false)}
              style={styles.closeBtn}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  app: {
    fontFamily: "'Orbitron', sans-serif",
    minHeight: "90vh",
    margin: 0,
    padding: 0,
    position: "relative",
    display: "flex",
    flexDirection: "column",
    overflowX: "hidden",
  },
  background: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "#236bc2a4",
    backgroundSize: "cover",
    backgroundPosition: "center",
    zIndex: -1,
  },
  header: {
    width: "100%",
    backgroundColor: "#19183B",
    padding: "10px 15px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 4px 6px rgba(0,0,0,0.3)",
    position: "fixed",
    top: 0,
    left: 0,
    zIndex: 1000,
  },
  logoTitle: { display: "flex", alignItems: "center" },
  logo: {
    width: "60px",
    height: "60px",
    marginRight: "15px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "5px solid #cf2f13ff",
  },
  title: {
    fontSize: "40px",
    fontFamily: "'Playfair Display', serif",
    fontWeight: "900",
    textTransform: "uppercase",
    color: "white",
    letterSpacing: "2px",
  },
  historyBtn: {
    marginRight: "50px",
    padding: "10px 20px ",
    backgroundColor: "#5682B1",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "16px",
  },
  boardContainer: {
    flex: 1,
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    justifyItems: "center",
    gap: "20px",           // increased gap
    padding: "100px 20px 20px 20px", // space under navbar
    position: "relative",
  },
  shapesWrapper: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    overflow: "hidden",
    zIndex: 1,
  },
  shape: {
    position: "absolute",
    bottom: "-60px",
    backgroundColor: "rgba(255,255,255,0.3)",
    animation: "float linear infinite",
  },
  footer: {
    width: "100%",
    textAlign: "center",
    fontSize: "12px",
    fontWeight: "bold",
    textTransform: "uppercase",
    padding: "15px 0",
    color: "white",
    backgroundColor: "rgba(0,0,0,0.6)",
    marginTop: "auto",
    boxShadow: "0 -4px 6px rgba(0,0,0,0.3)",
  },
  fullscreenNote: {
    textAlign: "center",
    fontSize: "16px",
    fontStyle: "italic",
    color: "#fff",
    margin: "20px 0",
  },
  modalBackdrop: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
  },
  modal: {
    background: "#fff",
    padding: "20px 30px",
    borderRadius: "10px",
    textAlign: "center",
    color: "#333",
    maxHeight: "80vh",
    overflowY: "auto",
    width: "80%",
    maxWidth: "600px",
  },
  historyList: {
    textAlign: "left",
    marginTop: "15px",
    fontSize: "16px",
    maxHeight: "60vh",
    overflowY: "auto",
  },
  resetAllBtn: {
    marginTop: "20px",
    marginRight: "10px",
    padding: "8px 16px",
    backgroundColor: "#ff4c4c",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "16px",
  },
  closeBtn: {
    marginTop: "20px",
    padding: "8px 16px",
    backgroundColor: "#6a11cb",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "16px",
  },
};

export default App;
