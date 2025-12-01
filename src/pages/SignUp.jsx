import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabase";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

const handleSignUp = async (e) => {
  e.preventDefault();

  if (!name) {
    toast.error("Please enter your name");
    return;
  }

  setLoading(true);

  try {
    const response = await fetch("http://localhost/food_ordering/registration.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: name,
        email: email,
        pass: password
      })
    });

    const result = await response.json();

    if (!response.ok || result.status === "error") {
      throw new Error(result.message || "Signup failed");
    }

    toast.success("Account created successfully!");
    setTimeout(() => navigate("/"), 2000);

  } catch (err) {
    console.error(err);
    toast.error(err.message || "Something went wrong");
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-8 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-black">
        <img
          src="https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg"
          alt="Background"
          className="w-full h-full object-cover opacity-30 blur-sm scale-110 animate-pulse-slow"
          style={{ animationDuration: "60s" }}
        />
        <div className="absolute inset-0 bg-black/70"></div>
      </div>

      {/* SignUp Card */}
      <div className="relative z-10 w-full max-w-md mx-auto">
        <div className="bg-black/80 backdrop-blur-lg rounded-3xl p-7 shadow-2xl border border-orange-500/30 transform hover:shadow-[0_0_60px_rgba(255,165,0,0.6)] transition-all duration-500">

          {/* Header */}
          <div className="text-center mb-10">
            <h1 className="text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-500 tracking-tight drop-shadow-[0_0_15px_#ff9900] mb-2">
              SIGN UP
            </h1>
            <p className="text-gray-500 text-lg italic">Create your account</p>
          </div>

         <form onSubmit={handleSignUp} className="flex flex-col gap-4">

  {/* Top Row: Name & Email */}
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
    {/* Name Field */}
    <div>
      <label className="block text-sm font-medium text-white mb-1">Full Name</label>
      <input
        type="text"
        placeholder="Your name"
        className="w-full p-4 rounded-xl bg-black/70 border border-orange-700/50 text-black placeholder-gray-500 focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-all outline-none shadow-inner shadow-orange-900/50"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
    </div>

    {/* Email Field */}
    <div>
      <label className="block text-sm font-medium text-white mb-1">Email Address</label>
      <input
        type="email"
        placeholder="email"
        className="w-full p-4 rounded-xl bg-black/70 border border-orange-700/50 text-black placeholder-gray-500 focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-all outline-none shadow-inner shadow-orange-900/50"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
    </div>
  </div>

  {/* Password Field (Full Width Below) */}
  <div>
    <label className="block text-sm font-medium text-white mb-1">Password</label>
    <input
      type="password"
      placeholder="password"
      className="w-full p-4 rounded-xl bg-black/70 border border-orange-700/50 text-black placeholder-gray-500 focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-all outline-none shadow-inner shadow-orange-900/50"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      required
    />
  </div>

  {/* SignUp Button */}
  <button
    type="submit"
    disabled={loading}
    className="mt-6 w-full p-4 bg-yellow-400 text-black font-extrabold text-xl rounded-xl shadow-[0_0_25px_rgba(255,165,0,0.7)] hover:bg-yellow-300 transition-colors duration-300 ease-in-out transform hover:scale-[1.03] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
  >
    {loading ? (
      <div className="flex items-center space-x-3 text-black">
        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-black"></div>
        <span>Creating...</span>
      </div>
    ) : (
      "🚀 Sign Up Now"
    )}
  </button>
</form>


          {/* Login Link */}
          <p className="mt-8 text-gray-400 text-center text-md">
            Already have an account?{" "}
            <span
              className="text-yellow-400 font-bold cursor-pointer hover:text-white transition-colors"
              onClick={() => navigate("/")}
            >
              Login Here
            </span>
          </p>

        </div>
      </div>

      <ToastContainer position="top-right" autoClose={2000} theme="dark" />
    </div>
  );
}
