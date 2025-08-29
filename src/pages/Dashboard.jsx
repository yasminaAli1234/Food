import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { saveAs } from "file-saver";
import { motion } from "framer-motion";

function Dashboard() {
  const [status, setStatus] = useState(null);
  const [timeLeft, setTimeLeft] = useState(600);
  const [gameOver, setGameOver] = useState(false);
  const [logs, setLogs] = useState([]);
  const [sensorData, setSensorData] = useState([]);
  const navigate = useNavigate();
  const { name } = useParams();

  const API_URL = "http://127.0.0.1:5000";

  const fetchStatus = async () => {
    try {
      const res = await axios.get(`${API_URL}/status`, {
        headers: { Accept: "application/json" },
      });

      if (typeof res.data !== "object") {
        console.error("❌ Unexpected response:", res.data);
        return;
      }

      setStatus(res.data);

      if (res.data.sensors) {
        const allStages = Object.values(res.data.sensors).flat();
        const newData = allStages.map((d) => ({
          stage: d.stage || "N/A",
          attempts: d.attempts ?? 0,
          input: d.code || "-",
          result: d.status || "-",
          time: new Date().toLocaleTimeString(),
        }));
        setSensorData(newData);
      }

      if (res.data.logs) {
        setLogs(res.data.logs.slice(-10));
      }
    } catch (err) {
      console.error("Error fetching status:", err);
    }
  };

  useEffect(() => {
    fetchStatus();
    const interval = setInterval(fetchStatus, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (timeLeft <= 0) {
      setGameOver(true);
      return;
    }
    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const exportCSV = () => {
    const csv = [
      ["time", "stage", "attempts", "input", "result"],
      ...sensorData.map((d) => [d.time, d.stage, d.attempts, d.input, d.result]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "sensor_data.csv");
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-start p-6 relative text-white overflow-hidden"
      style={{
        background: "linear-gradient(to bottom, #1a0000, #000000)",
       fontFamily: "'Orbitron', sans-serif",
      }}
    >
      {/* تأثير الدم النازل */}
      {/* <div className="absolute top-0 left-0 w-full h-32 bg-red-800 rounded-b-full blur-3xl opacity-30"></div> */}

      <motion.button
        onClick={() => navigate(-1)}
        className="absolute top-6 left-6 px-4 py-2 bg-red-700 text-white font-bold rounded-xl shadow-lg hover:scale-105 transition-all"
        whileHover={{ scale: 1.1 }}
      >
        🔙 Back
      </motion.button>

      <div className="text-center mb-10">
        <motion.h1
          className="text-5xl font-extrabold text-red-600 drop-shadow-lg"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          🩸 Escape Room Horror 🩸
        </motion.h1>
        <motion.div
          className="text-6xl font-extrabold text-yellow-400 mt-6"
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ repeat: Infinity, duration: 1 }}
        >
          ⏳ {minutes}:{seconds.toString().padStart(2, "0")}
        </motion.div>
      </div>

      {gameOver && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center bg-black/95 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <h2 className="text-7xl font-extrabold text-red-600 animate-pulse">
            💀 GAME OVER 💀
          </h2>
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-6xl z-10">
        <div className="bg-black/80 rounded-2xl shadow-2xl p-6 border border-red-900">
          <h2 className="text-xl mb-2 font-semibold">🚪 Door Status</h2>
          <p
            className={`text-3xl font-extrabold ${
              status?.door === "open" ? "text-green-400" : "text-red-500"
            }`}
          >
            {status?.door?.toUpperCase() || "UNKNOWN"}
          </p>
        </div>

        <div className="bg-black/80 rounded-2xl shadow-2xl p-6 border border-purple-900">
          <h2 className="text-xl mb-4 font-semibold">🎮 Current Stage</h2>
          <p className="text-2xl font-extrabold text-purple-400 mb-4">
            {status?.stage || "N/A"}
          </p>
        </div>

        <div className="bg-black/80 rounded-2xl shadow-2xl p-6 col-span-2 border border-green-900 overflow-auto">
          <h2 className="text-xl mb-4 font-semibold">📋 Game Attempts</h2>
          <table className="w-full text-left border-collapse border border-gray-700">
            <thead>
              <tr className="bg-gray-900 text-red-500">
                <th className="p-2 border border-gray-700">Time</th>
                <th className="p-2 border border-gray-700">Stage</th>
                <th className="p-2 border border-gray-700">Attempts</th>
                <th className="p-2 border border-gray-700">Input</th>
                <th className="p-2 border border-gray-700">Result</th>
              </tr>
            </thead>
            <tbody>
              {sensorData.map((row, idx) => (
                <tr key={idx} className="hover:bg-gray-800">
                  <td className="p-2 border border-gray-700">{row.time}</td>
                  <td className="p-2 border border-gray-700">{row.stage}</td>
                  <td className="p-2 border border-gray-700">{row.attempts}</td>
                  <td className="p-2 border border-gray-700">{row.input}</td>
                  <td
                    className={`p-2 border border-gray-700 ${
                      row.result === "success"
                        ? "text-green-400"
                        : row.result === "fail"
                        ? "text-red-400"
                        : "text-yellow-400"
                    }`}
                  >
                    {row.result}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <button
            onClick={exportCSV}
            className="mt-4 px-4 py-2 bg-yellow-500 rounded-xl hover:bg-yellow-600 text-black font-bold"
          >
            ⬇️ Export CSV
          </button>
        </div>

        <div className="bg-black/80 rounded-2xl shadow-2xl p-6 col-span-2 border border-gray-700">
          <h2 className="text-xl mb-4 font-semibold">📜 Logs</h2>
          <ul className="space-y-2">
            {logs.map((log, idx) => (
              <li key={idx} className="text-gray-300">
                🔹 {log}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
