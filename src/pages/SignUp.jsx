import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabase";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false); // حالة التحميل
  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    e.preventDefault();
    if (!name) {
      toast.error("Please enter your name");
      return;
    }
    setLoading(true); // بدأ التحميل
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: name },
        },
      });

      if (error) throw error;

      toast.success("Account created successfully! Check your email 📩");

      setTimeout(() => {
        navigate("/");
      }, 2000);
    } catch (err) {
      console.log(err);
      toast.error(err.message || "Something went wrong, try again");
    } finally {
      setLoading(false); // وقف التحميل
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
      {/* الخلفية */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/asfalt-light.png')] opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-red-950/30 to-black"></div>
      </div>

      {/* المحتوى */}
      <div className="relative z-10 w-96 p-8 rounded-2xl shadow-2xl border border-blue-900 bg-black/40 backdrop-blur-md">
        <h1 className="text-5xl font-extrabold mb-8 text-center text-blue-400 drop-shadow-[0_0_15px_#00f] animate-pulse">
          Sign Up
        </h1>
        <form onSubmit={handleSignUp} className="flex flex-col gap-6">
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="p-3 rounded-lg text-black bg-black/70 border border-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder-gray-400"
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-3 rounded-lg text-black bg-black/70 border border-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder-gray-400"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-3 rounded-lg text-black bg-black/70 border border-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder-gray-400"
          />
          <button
            type="submit"
            disabled={loading}
            className="p-3 bg-blue-600 rounded-xl font-bold uppercase tracking-widest shadow-lg shadow-blue-500/40 hover:bg-blue-700 transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Creating..." : "Sign Up"}
          </button>
        </form>
        <p className="mt-6 text-gray-400 text-center">
          Already have an account?{" "}
          <span
            className="text-green-400 cursor-pointer hover:underline"
            onClick={() => navigate("/")}
          >
            Login
          </span>
        </p>
      </div>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}
