import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// **********************************************
// ********* Refined Modern Login Design **********
// **********************************************

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Simulate the login process
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // You can use (fetch/axios) here to send your data to the backend API
      // Example: const response = await fetch('YOUR_BACKEND_API/login', { ... });

      setTimeout(() => {
        toast.success("Welcome back! Redirecting...", { icon: "🔥" });
       
        navigate("/home", { replace: true });
        setLoading(false);
      }, 1500);
    } catch (err) {
      toast.error("Invalid Credentials. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-8 relative overflow-hidden">
      {/* 1. Dynamic Background */}
      <div className="absolute inset-0 bg-black">
        {/* Background image with blur and slow animation */}
        <img
          src="https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg"
          alt="Abstract Food"
          className="w-full h-full object-cover opacity-30 blur-sm scale-110 animate-pulse-slow"
          style={{ animationDuration: '60s' }} // Very slow background movement
        />
        <div className="absolute inset-0 bg-black/70"></div> {/* Additional dark overlay for focus */}
      </div>

      {/* 2. Main Login Card (Smaller Size: max-w-md) */}
      <div className="relative z-10 w-full max-w-md mx-auto"> 
        <div className="bg-black/80 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-orange-500/30 transform hover:shadow-[0_0_60px_rgba(255,165,0,0.6)] transition-all duration-500">
          
          {/* Header and Title (Clearer Font and Color) */}
          <div className="text-center mb-10">
            <h1 className="text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-500 tracking-tight drop-shadow-[0_0_15px_#ff9900] mb-2">
               LOGIN
            </h1>
            <p className="text-gray-500 text-lg italic">Access your food dashboard</p>
          </div>

          <form onSubmit={handleLogin} className="flex flex-col text-black gap-6">

            {/* Email Input Field */}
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

            {/* Password Input Field */}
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

          {/* Login Button */}
<button
  type="submit"
  disabled={loading}
  className="
    mt-6 w-full p-4 
    bg-yellow-400 
    text-black font-extrabold text-xl 
    rounded-xl shadow-[0_0_25px_rgba(255,165,0,0.7)] 
    hover:bg-yellow-300 
    transition-colors duration-300 ease-in-out 
    transform hover:scale-[1.03] 
    disabled:opacity-50 disabled:cursor-not-allowed 
    flex items-center justify-center
  "
>
  {loading ? (
    <div className="flex items-center space-x-3 text-black">
      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-black"></div>
      <span>Logging In...</span>
    </div>
  ) : (
    "🍊 Login Now"
  )}
</button>

          </form>

          {/* Sign Up Link */}
          <p className="mt-8 text-gray-400 text-center text-md">
            First time here?{" "}
            <span
              className="text-yellow-400 font-bold cursor-pointer hover:text-white transition-colors"
              onClick={() => navigate("/signup")}
            >
              Create Your Account
            </span>
          </p>

        </div>
      </div>

      <ToastContainer position="top-right" autoClose={2000} theme="dark" />
    </div>
  );
}