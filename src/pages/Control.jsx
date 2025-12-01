import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Control() {
  const [status, setStatus] = useState(null);
  const [logs, setLogs] = useState([]);
  const API_URL = "http://127.0.0.1:5000";
  const navigate = useNavigate();

  const fetchStatus = async () => {
    try {
      const res = await axios.get(`${API_URL}/status`);
      const data = res.data || {};
      setStatus(data);
      setLogs((data.logs || []).slice(-10).reverse());
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchStatus();
    const interval = setInterval(fetchStatus, 3000);
    return () => clearInterval(interval);
  }, []);

  const sendCommand = async (command) => {
    try {
      await axios.post(`${API_URL}/control`, { command });
      fetchStatus();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-start relative overflow-hidden px-4"
      style={{
        background: "radial-gradient(circle at top, #1a0000, #000000 80%)",
        color: "white",
        fontFamily: "'Orbitron', sans-serif",
      }}
    >
      {/* الخلفية */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/asfalt-light.png')] opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-red-950/30 to-black"></div>
      </div>

      {/* زرار الرجوع */}
      <motion.button
        onClick={() => navigate(-1)}
        className="absolute top-6 left-6 px-5 py-2 bg-red-700 text-white font-bold rounded-lg shadow-lg hover:scale-105 transition-all z-50"
        whileHover={{ scale: 1.1 }}
      >
        🔙 Back
      </motion.button>

      {/* عنوان */}
      <motion.h1
        className="text-5xl font-extrabold mt-20 mb-8 tracking-widest text-yellow-400 drop-shadow-[0_0_20px_#ff0000] text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        ⚡ Control Panel
      </motion.h1>

      {status ? (
        <motion.div
          className="w-full max-w-4xl bg-black/70 rounded-2xl shadow-2xl p-8 border border-red-900 flex flex-col gap-8 z-10"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* حالة الباب */}
          <div className="text-center">
            <p
              className={`text-3xl font-extrabold ${
                status?.door === "open" ? "text-green-400" : "text-red-500"
              } animate-pulse`}
            >
              🚪 Door: {status?.door?.toUpperCase() || "UNKNOWN"}
            </p>
          </div>

          {/* أزرار التحكم */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {/* <button
              onClick={() =>
                sendCommand(status?.door === "open" ? "servo_close" : "servo_open")
              }
              className={`px-6 py-3 rounded-lg font-bold shadow-lg hover:scale-105 transition ${
                status?.door === "open"
                  ? "bg-red-600 hover:bg-red-700"
                  : "bg-green-600 hover:bg-green-700"
              }`}
            >
              {status?.door === "open" ? "🔒 Close Door" : "🔓 Open Door"}
            </button> */}

            <button
              onClick={() => sendCommand("led_on")}
              className="px-6 py-3 rounded-lg font-bold bg-yellow-500 hover:bg-yellow-600 shadow-lg hover:scale-105 transition"
            >
              💡 LED On
            </button>
{/* 
            <button
              onClick={() => sendCommand("servo_close")}
              className="px-6 py-3 rounded-lg font-bold bg-purple-600 hover:bg-purple-700 shadow-lg hover:scale-105 transition"
            >
              🌀 Servo Close
            </button> */}

            <button
              onClick={() => sendCommand("reset")}
              className="px-6 py-3 rounded-lg font-bold bg-blue-600 hover:bg-blue-700 shadow-lg hover:scale-105 transition"
            >
              🔄 Reset
            </button>

            <button
              onClick={() => sendCommand("skip")}
              className="px-6 py-3 rounded-lg font-bold bg-pink-600 hover:bg-pink-700 shadow-lg hover:scale-105 transition"
            >
              ⏭ Skip
            </button>
          </div>

          {/* معلومات إضافية */}
          <div className="bg-black/40 p-4 rounded-lg text-center border border-gray-700">
            <p>🌡 Temperature: {status?.temperature ?? "N/A"}°C</p>
            <p>💨 Gas Level: {status?.gas_level ?? "N/A"}</p>
            <p>🎯 Stage: {status?.stage || "N/A"}</p>
          </div>

          {/* اللوجات */}
          <div className="bg-black/50 rounded-lg p-4 overflow-y-auto h-48 border border-gray-700">
            <h2 className="text-xl font-bold mb-2 text-yellow-400">📜 Logs</h2>
            <ul className="text-sm space-y-1">
              {logs.map((log, index) => (
                <li key={index}>• {log}</li>
              ))}
            </ul>
          </div>
        </motion.div>
      ) : (
        <p className="text-gray-400 text-xl animate-pulse mt-20">Loading status...</p>
      )}
    </div>
  );
}
