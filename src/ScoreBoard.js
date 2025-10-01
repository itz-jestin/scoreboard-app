import React, { useState, useEffect } from "react";

const ScoreBoard = ({ id, color, addHistory, resetAllSignal, wideMode }) => {
  const [points, setPoints] = useState(
    () => parseInt(localStorage.getItem(`teamPoints-${id}`)) || 0
  );
  const [teamName, setTeamName] = useState(
    () => localStorage.getItem(`teamName-${id}`) || ""
  );
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    if (resetAllSignal > 0) setPoints(0);
  }, [resetAllSignal]);

  const increase = (val = 1) => {
    setPoints((p) => {
      const newPoints = p + val;
      addHistory(`${teamName || `Team ${id + 1}`} +${val} ➜ ${newPoints}`);
      return newPoints;
    });
  };

  const decrease = (val = 1) => {
    setPoints((p) => {
      const newPoints = p - val;
      addHistory(`${teamName || `Team ${id + 1}`} -${val} ➜ ${newPoints}`);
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
        width: wideMode ? "410px" : "310px",
        padding: "50px",
      }}
    >
      <h1 style={styles.points}>{points}</h1>

      {/* Buttons in 2x2 grid */}
      <div style={styles.buttonGrid}>
        <button onClick={() => increase(1)} style={styles.smallButton}>+</button>
        <button onClick={() => decrease(1)} style={styles.smallButton}>-</button>
        <button onClick={() => increase(10)} style={styles.smallButton}>+10</button>
        <button onClick={() => decrease(10)} style={styles.smallButton}>-10</button>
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
  points: { fontSize: "120px", margin: "15px 0" },
  buttonGrid: {
    display: "grid",
    gridTemplateColumns: "max-content max-content",
    gap: "10px 5px",
    justifyContent:"center",
    justifyItems: "center",
    margin:"0"
  },
  smallButton: {
    padding: "5px 5px",
    fontSize: "15px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    backgroundColor: "#fcf9faff",
    color: "#333",
    border:"1px solid black",
    fontWeight: "bold",
    width: "50px",
  },
  resetButton: {
    padding: "12px 18px",
    marginTop: "10px",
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
    fontSize: "20px",
    fontWeight:"bold"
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
