import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import React from "react";

export default function Checkout() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:5000/cart_items").then(res => setCart(res.data));
  }, []);

  const handleCheckout = async () => {
    const total = cart.reduce((sum, item) => sum + (item.quantity * 100), 0);

    const orderRes = await axios.post("http://localhost:5000/orders", {
      user_id: 1,
      order_date: new Date(),
      total_price: total,
      status: "pending"
    });

    const orderId = orderRes.data.id;

    for (let item of cart) {
      await axios.post("http://localhost:5000/order_items", {
        order_id: orderId,
        product_id: item.product_id,
        quantity: item.quantity,
        price: 100
      });
      await axios.delete(`http://localhost:5000/cart_items/${item.cart_item_id}`);
    }

    navigate(`/order-success/${orderId}`);
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-semibold mb-4">Checkout</h1>

      <button
        onClick={handleCheckout}
        className="bg-green-600 text-white p-3 rounded"
      >
        Confirm Order
      </button>
    </div>
  );
}
