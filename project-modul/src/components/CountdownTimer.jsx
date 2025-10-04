import { useState, useEffect } from "react";

function CountdownTimer() {
  const [time, setTime] = useState(10);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let timer;
    if (isActive && time > 0) {
      timer = setTimeout(() => setTime((prev) => prev - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [isActive, time]);

  const handleStart = () => {
    setTime(10);
    setIsActive(true);
  };
  const handleStop = () => setIsActive(false);
  const handleReset = () => {
    setTime(10);
    setIsActive(false);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>
        {time > 0 ? `⏳ Осталось: ${time} секунд` : "✅ Время вышло!"}
      </h1>
      <div style={styles.buttons}>
        <button onClick={handleStart} style={styles.button}>▶️ Старт</button>
        <button onClick={handleStop} style={styles.button}>⏸️ Стоп</button>
        <button onClick={handleReset} style={styles.button}>🔄 Сброс</button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "100vh",
    backgroundColor: "#f0f4f8",
  },
  title: { fontSize: "2rem", marginBottom: "20px" },
  buttons: { display: "flex", gap: "10px" },
  button: {
    padding: "10px 20px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    backgroundColor: "#007bff",
    color: "#fff",
  },
};

export default CountdownTimer;
