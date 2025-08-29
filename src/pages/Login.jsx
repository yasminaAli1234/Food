import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabase";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false); // حالة التحميل
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true); // بدأ التحميل
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      const userName = data.user?.user_metadata?.full_name || "User";

      toast.success("Logged in successfully!");
      setTimeout(() => {
        navigate(`/home/${userName}`);
      }, 1500);
    } catch (err) {
      console.log(err);
      toast.error(err.message || "Email or password is incorrect");
    } finally {
      setLoading(false); // وقف التحميل بعد النتيجة
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden text-white"
      style={{
        background: "radial-gradient(circle at top, #1a0000, #000000 80%)",
        fontFamily: "'Orbitron', sans-serif",
      }}
    >
      {/* خلفية Texture + Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/asfalt-light.png')] opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-red-950/30 to-black"></div>
      </div>

      {/* المحتوى */}
      <div className="relative z-10 w-96 p-8 rounded-2xl shadow-2xl border border-red-900 bg-black/40 backdrop-blur-md">
        <h1 className="text-5xl font-extrabold mb-8 text-center text-yellow-400 drop-shadow-[0_0_15px_#ff0000] animate-pulse">
          Login
        </h1>
        <form onSubmit={handleLogin} className="flex flex-col gap-6">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-3 rounded-lg text-black bg-black/70 border border-red-800 focus:outline-none focus:ring-2 focus:ring-red-600 placeholder-gray-400"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-3 rounded-lg text-black bg-black/70 border border-red-800 focus:outline-none focus:ring-2 focus:ring-red-600 placeholder-gray-400"
          />
          <button
            type="submit"
            disabled={loading} // منع الضغط وقت التحميل
            className="p-3 bg-green-600 rounded-xl font-bold uppercase tracking-widest shadow-lg shadow-green-500/40 hover:bg-green-700 transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Loading..." : "Login"}
          </button>
        </form>
        <p className="mt-6 text-gray-400 text-center">
          Don&apos;t have an account?{" "}
          <span
            className="text-blue-400 cursor-pointer hover:underline"
            onClick={() => navigate("/signup")}
          >
            Sign Up
          </span>
        </p>
      </div>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}
