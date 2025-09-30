import React, { useState, useEffect } from "react";

const ScoreBoard = ({ id, color, addHistory, resetAllSignal, wideMode }) => {
  const [points, setPoints] = useState(
    () => parseInt(localStorage.getItem(`teamPoints-${id}`)) || 0
  );
  const [teamName, setTeamName] = useState(
    () => localStorage.getItem(`teamName-${id}`) || ""
  );
  const [showConfirm, setShowConfirm] = useState(false);

  // 🔄 Reset when parent sends resetAllSignal
  useEffect(() => {
    if (resetAllSignal > 0) setPoints(0);
  }, [resetAllSignal]);

  const increase = () => {
    setPoints((p) => {
      const newPoints = p + 1;
      addHistory(`${teamName || `Team ${id + 1}`} +1 ➜ ${newPoints}`);
      return newPoints;
    });
  };

  const decrease = () => {
    setPoints((p) => {
      const newPoints = p - 1;
      addHistory(`${teamName || `Team ${id + 1}`} -1 ➜ ${newPoints}`);
      return newPoints;
    });
  };

  const confirmClear = () => {
    addHistory(`${teamName || `Team ${id + 1}`} reset ➜ 0`);
    setPoints(0);
    setShowConfirm(false);
  };

  return (
    <div
      style={{
        ...styles.container,
        backgroundColor: color,
        width: wideMode ? "410px" : "310px", // slightly larger
        padding: "50px",                     // slightly larger padding
      }}
    >
      <h1 style={styles.points}>{points}</h1>
      <div>
        <button onClick={increase} style={styles.button}>+</button>
        <button onClick={decrease} style={styles.button}>-</button>
      </div>
      <button onClick={() => setShowConfirm(true)} style={styles.resetButton}>
        Reset
      </button>
      <input
        type="text"
        placeholder="Enter Team Name"
        value={teamName}
        onChange={(e) => setTeamName(e.target.value)}
        style={styles.input}
      />

      {/* Confirm modal */}
      {showConfirm && (
        <div style={styles.modalBackdrop}>
          <div style={styles.modal}>
            <p>Clear points for this team?</p>
            <button onClick={confirmClear} style={styles.modalBtn}>Clear</button>
            <button onClick={() => setShowConfirm(false)} style={styles.modalBtn}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    borderRadius: "20px",
    padding: "40px",
    margin: "20px",
    textAlign: "center",
    color: "#fff",
    boxShadow: "0 15px 20px rgba(0,0,0,0.4)",
    transition: "width 0.3s ease",
  },
  points: { fontSize: "70px", margin: "15px 0" },
  button: {
    padding: "16px 22px",
    margin: "5px",
    fontSize: "28px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    backgroundColor: "#fff",
    color: "#333",
    fontWeight: "bold",
  },
  resetButton: {
    padding: "12px 18px",
    marginTop: "18px",
    backgroundColor: "#d11818ff",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  input: {
    marginTop: "20px",
    padding: "10px",
    width: "90%",
    borderRadius: "8px",
    border: "1px solid #ccc",
    textAlign: "center",
    fontSize: "18px",
  },
  modalBackdrop: {
    position: "fixed",
    top: 0, left: 0,
    width: "100%", height: "100%",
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
  },
  modalBtn: {
    margin: "10px",
    padding: "8px 15px",
    fontSize: "16px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    backgroundColor: "#6a11cb",
    color: "#fff",
    fontWeight: "bold",
  },
};

export default ScoreBoard;
