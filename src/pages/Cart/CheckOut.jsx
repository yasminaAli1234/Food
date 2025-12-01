import { useCart } from "../../Context/CartContext";
import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Mock Data
const foodItems = [
  { item_id: 1, item_name: "Chicken Burger", price: 120 },
  { item_id: 2, item_name: "Pasta Alfredo", price: 150 },
  { item_id: 3, item_name: "Pizza Pepperoni", price: 200 },
];

const currentUser = { user_id: 1 };

export default function Checkout({ addOrder }) {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  const cartWithDetails = useMemo(() => {
    return cart.map((item) => {
      const product = foodItems.find((f) => f.item_id === item.product_id);
      return { ...item, ...product };
    });
  }, [cart]);

  const subtotal = cartWithDetails.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const delivery = subtotal > 0 ? 20 : 0;
  const total = subtotal + delivery;

  const [shipping, setShipping] = useState({
    name: "",
    phone: "",
    address: "",
  });
  const [payment, setPayment] = useState("cash");

  const fakePlaceOrder = (orderData) =>
    new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          status: "success",
          order_id: Math.floor(Math.random() * 90000) + 10000,
        });
      }, 1000);
    });

  const placeOrder = async () => {
    if (!shipping.name || !shipping.phone || !shipping.address) {
      toast.error("Please fill all shipping fields");
      return;
    }

    const orderPayload = {
      user_id: currentUser.user_id,
      payment_method: payment,
      items: cartWithDetails,
      subtotal,
      delivery,
      total,
      shipping,
      status: "Pending",
      payment_status: payment === "cash" ? "Paid" : "Unpaid",
      order_date: new Date().toLocaleDateString(),
    };

    const res = await fakePlaceOrder(orderPayload);

    if (res.status === "success") {
      toast.success(`Order #${res.order_id} placed successfully!`);
      addOrder({ ...orderPayload, order_id: res.order_id });
      clearCart();
      setTimeout(() => navigate("/home/my-orders"), 1200);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

    
      <button
        onClick={() => navigate(-1)}
        className="mb-6 px-5 py-2 bg-red-800 text-white rounded-xl font-bold shadow-md hover:bg-red-600 transition"
      >
        ← Back
      </button>

      <h1 className="text-4xl font-extrabold text-red-800 mb-10 text-center">
        Checkout Page 🧾
      </h1>

      {/* Full width layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 w-full">

        {/* Shipping */}
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-xl space-y-6 border border-gray-200">
          <h2 className="text-2xl font-bold text-red-800 mb-4">Shipping Information</h2>

          <div>
            <label className="font-bold">Full Name</label>
            <input
              type="text"
              className="w-full p-3 border rounded-xl mt-1 focus:outline-none focus:ring-2 focus:ring-red-700"
              onChange={(e) => setShipping({ ...shipping, name: e.target.value })}
            />
          </div>

          <div>
            <label className="font-bold">Phone Number</label>
            <input
              type="text"
              className="w-full p-3 border rounded-xl mt-1 focus:outline-none focus:ring-2 focus:ring-red-700"
              onChange={(e) => setShipping({ ...shipping, phone: e.target.value })}
            />
          </div>

          <div>
            <label className="font-bold">Address</label>
            <textarea
              className="w-full p-3 border rounded-xl mt-1 focus:outline-none focus:ring-2 focus:ring-red-700"
              rows={3}
              onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
            ></textarea>
          </div>

          <h2 className="text-2xl font-bold text-red-800 mt-6">Payment Method</h2>
          <div className="space-y-3 mt-3">
            <label className="flex items-center gap-3">
              <input type="radio" name="payment" checked={payment === "cash"} onChange={() => setPayment("cash")} />
              <span className="font-semibold">Cash on Delivery</span>
            </label>

            <label className="flex items-center gap-3">
              <input type="radio" name="payment" checked={payment === "card"} onChange={() => setPayment("card")} />
              <span className="font-semibold">Credit / Debit Card</span>
            </label>
          </div>
        </div>

        {/* Summary */}
        <div className="bg-gray-50 p-6 rounded-3xl shadow-xl border border-gray-200 h-fit">
          <h2 className="text-2xl font-bold text-red-800 mb-4">Order Summary</h2>

          {cartWithDetails.map((item) => (
            <div key={item.product_id} className="flex justify-between mb-3">
              <span>{item.item_name} × {item.quantity}</span>
              <span>{item.price * item.quantity} EGP</span>
            </div>
          ))}

          <div className="border-t pt-3 mt-3">
            <div className="flex justify-between mb-2">
              <span>Subtotal</span> <span>{subtotal} EGP</span>
            </div>

            <div className="flex justify-between mb-2">
              <span>Delivery</span> <span>{delivery} EGP</span>
            </div>

            <div className="flex justify-between text-xl font-bold mt-3">
              <span>Total</span> <span>{total} EGP</span>
            </div>
          </div>

          <button
            className="w-full mt-6 py-3 bg-yellow-600 text-black font-bold text-xl rounded-xl hover:bg-yellow-500"
            onClick={placeOrder}
          >
            Place Order ✔
          </button>
        </div>
      </div>

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}
