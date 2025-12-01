import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import SignUp from "./pages/SignUp";
import Login from "./pages/Login";
import Description from "./pages/Description";
import Cart from "./pages/Cart/Cart";


function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/home/:name?" element={<Home />} />
      <Route path="/item/:id" element={<Description />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/home/cart" element={<Cart />} />
    </Routes>
  );
}

export default App;
