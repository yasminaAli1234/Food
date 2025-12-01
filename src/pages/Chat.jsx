import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function Chat() {
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "🤖 Hello! I'm your escape room assistant. How can I help?",
    },
  ]);
  const [input, setInput] = useState("");

  const API_URL = "http://127.0.0.1:5000";
  const navigate = useNavigate();

const sendMessage = async () => {
  if (!input.trim()) return;

  const newMsg = { sender: "user", text: input };
  setMessages([...messages, newMsg]);

  // أظهر كلمة "loading"
  const loadingMsg = { sender: "bot", text: "thinking..." };
  setMessages((prev) => [...prev, loadingMsg]);

  try {
    const res = await axios.post(`${API_URL}/chat`, { message: input });
    const reply = res.data.reply;

    // استبدل رسالة "loading" بالرد الحقيقي
    setMessages((prev) =>
      prev.map((msg) => (msg === loadingMsg ? { sender: "bot", text: reply } : msg))
    );
  } catch (err) {
    console.error("Error sending message:", err);
    // استبدل رسالة "loading" برسالة الخطأ
    setMessages((prev) =>
      prev.map((msg) => (msg === loadingMsg ? { sender: "bot", text: "❌ Error: can't reach server." } : msg))
    );
  }

  setInput("");
};

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-6"
      style={{
        background:
          "radial-gradient(circle at top, #1a0000 0%, #0f0f0f 100%)",
        fontFamily: "'Orbitron', sans-serif",
      }}
    >
            <motion.button
        onClick={() => navigate(-1)}
        className="absolute top-6 left-6 px-4 py-2 bg-red-700 text-white font-bold rounded-xl shadow-lg hover:scale-105 transition-all"
        whileHover={{ scale: 1.1 }}
      >
        🔙 Back
      </motion.button>

      {/* Title */}
      <h1 className="text-4xl font-bold text-red-500 mb-2 drop-shadow-lg tracking-widest">
        💬 Escape Room Chatbot
      </h1>
      <p className="text-gray-400 mb-6 italic">
        Solve puzzles, survive the room 🔐
      </p>

      {/* Chat Container */}
      <div className="w-full max-w-2xl bg-black/80 rounded-2xl shadow-2xl flex flex-col p-5 h-[70vh] border border-red-800/50">
        {/* Chat window */}
        <div className="flex-1 overflow-y-auto space-y-3 mb-4 scrollbar-thin scrollbar-thumb-red-800/60 pr-2">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`p-3 rounded-xl max-w-[75%] break-words shadow-md ${
                msg.sender === "user"
                  ? "bg-red-600 text-white self-end ml-auto shadow-red-900/50"
                  : "bg-gray-800 text-green-300 self-start mr-auto shadow-green-900/50"
              }`}
            >
              {msg.text}
            </div>
          ))}
        </div>

        {/* Input box */}
        <div className="flex gap-3">
          <input
            type="text"
            className="flex-1 p-3 rounded-xl bg-gray-900 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-600 shadow-inner"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button
            onClick={sendMessage}
            className="px-6 py-2 bg-red-600 rounded-xl text-white font-semibold hover:bg-red-700 transition transform hover:scale-105 shadow-lg shadow-red-900/50"
          >
            Send 🚀
          </button>
        </div>
      </div>
    </div>
  );
}

export default Chat;
