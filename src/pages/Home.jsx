import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { supabase } from "../supabase";
import { toast } from "react-toastify";


// زر مخصص مع hover effect
function Button({ to, onClick, children, color }) {
  const colors = {
    green: "bg-green-600 hover:bg-green-800 shadow-lg shadow-green-500/50",
    blue: "bg-blue-600 hover:bg-blue-800 shadow-lg shadow-blue-500/50",
    red: "bg-red-600 hover:bg-red-800 shadow-lg shadow-red-500/50",
    gray: "bg-gray-600 hover:bg-gray-800 shadow-lg shadow-gray-500/50",
  };

  // لو في onClick، يبقى زرار عادي
  if (onClick) {
    return (
      <button
        onClick={onClick}
        className={`px-6 py-2 rounded-xl text-white font-bold tracking-wide uppercase transition-all duration-300 transform hover:scale-110 ${colors[color]}`}
      >
        {children}
      </button>
    );
  }

  // غير كده، يبقى Link
  return (
    <Link
      to={to}
      className={`px-6 py-2 rounded-xl text-white font-bold tracking-wide uppercase transition-all duration-300 transform hover:scale-110 ${colors[color]}`}
    >
      {children}
    </Link>
  );
}

// Navbar
function Navbar({ username }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast.error("Logout failed!");
    } else {
      toast.success("Logged out successfully!");
      setTimeout(() => {
        navigate("/signup");
      }, 1000);
    }
  };

  return (
    <nav
      className="w-full flex justify-between items-center p-4 text-white shadow-xl border-b border-red-900 z-50"
      style={{
        background:
          "linear-gradient(135deg, #0f0f0f 20%, #1a0f1f 50%, #3b0000 100%)",
      }}
    >
      <div className="flex items-center gap-3 text-2xl font-extrabold tracking-wider">
        🧟‍♂️ <span className="text-red-500 drop-shadow-lg">Escape Room</span>
      </div>
      <div className="flex items-center gap-4">
        <span className="hidden md:block text-yellow-400 font-semibold">
          Welcome, {username}!
        </span>
        <Button to="/home/dashboard" color="green">Dashboard</Button>
        <Button to="/home/control" color="blue">Control</Button>
        <Button to="/home/chat" color="red">Chat</Button>
        <Button onClick={handleLogout} color="gray">Logout</Button>
      </div>
    </nav>
  );
}


// عنوان رئيسي
function HeroTitle() {
  return (
    <h1 className="text-6xl md:text-7xl font-extrabold mb-6 tracking-widest text-red-600 drop-shadow-[0_0_20px_#ff0000] animate-pulse text-center">
      Welcome to <span className="text-yellow-400">Escape Room</span> 🕵️‍♀️
    </h1>
  );
}

// وصف اللعبة
function GameDescription() {
  return (
    <div className="max-w-3xl text-center mt-6 px-4 animate-fadeIn">
      <h2 className="text-3xl font-bold mb-4 text-yellow-400 drop-shadow-md">
        Are you ready for the ultimate challenge?
      </h2>
      <p className="text-lg md:text-xl mb-6 leading-relaxed text-gray-200">
        Step into a <span className="text-red-400 font-semibold">thrilling Escape Room</span> adventure where every level tests your
        wits, reflexes, and courage. Solve puzzles, crack secret codes, and
        navigate through mysterious challenges. 🕵️‍♀️ <br />
        <span className="text-red-500 font-bold">Only the clever and brave will survive</span> – can you escape in time?
      </p>
    </div>
  );
}

// الصفحة الرئيسية
export default function Home() {
  const { name } = useParams(); // هتيجي من URL

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-start relative overflow-hidden"
      style={{
        background:
          "radial-gradient(circle at top, #1a0000, #000000 80%)",
        color: "white",
        fontFamily: "'Orbitron', sans-serif",
      }}
    >
      {/* خلفية متحركة عشان تدي جو رعب */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/asfalt-light.png')] opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-red-950/30 to-black"></div>
      </div>

      <Navbar username={name} />
      <div className="flex flex-col items-center justify-center flex-1 mt-20 px-4 relative z-10">
        <HeroTitle />
        <GameDescription />
      </div>
    </div>
  );
}
