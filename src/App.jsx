import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import SignUp from "./pages/SignUp";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Control from "./pages/Control";
import Chat from "./pages/Chat";


function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/home/:name?" element={<Home />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/home/:name?/dashboard" element={<Dashboard />} />
      <Route path="/home/:name?/control" element={<Control />} />
       <Route path="/home/:name?/chat" element={<Chat />} />
    </Routes>
  );
}

export default App;
