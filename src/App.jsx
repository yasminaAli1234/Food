import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import { CartProvider } from "./Context/CartContext"; 

import Home from "./pages/Home";
import SignUp from "./pages/SignUp";
import Login from "./pages/Login";
import Description from "./pages/Description";
import Cart from "./pages/Cart/Cart";
import Checkout from "./pages/Cart/CheckOut";
import MyOrders from "./pages/Cart/OrderSuccess";
import Menu from "./pages/Menu";

function App() {
  const [orders, setOrders] = useState([]);

  const addOrder = (order) => setOrders((prev) => [order, ...prev]);

  return (
    <CartProvider>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home/:name?" element={<Home />} />
        <Route path="/item/:id" element={<Description />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/home/cart" element={<Cart />} />
        <Route path="/home/cart/checkout" element={<Checkout addOrder={addOrder} />} />
        <Route path="/home/my-orders" element={<MyOrders orders={orders} />} />
        <Route path="/home/menu" element={<Menu/>} />
      </Routes>
    </CartProvider>
  );
}

export default App;

