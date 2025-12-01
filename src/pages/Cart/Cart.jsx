import { useCart } from "../../Context/CartContext";
import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";

const foodItems = [
  {
    item_id: 1,
    item_name: "Chicken Burger",
    price: 120,
    image: "https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg"
  },
  {
    item_id: 2,
    item_name: "Pasta Alfredo",
    price: 150,
    image: "https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg"
  },
  {
    item_id: 3,
    item_name: "Pizza Pepperoni",
    price: 200,
    image: "https://images.pexels.com/photos/825661/pexels-photo-825661.jpeg"
  }
];

export default function Cart() {
  const { cart, removeFromCart, updateCartQty } = useCart();
  const navigate = useNavigate();

  const cartWithDetails = useMemo(() => {
    if (!cart) return [];
    return cart.map((item) => {
      const product = foodItems.find((p) => p.item_id === item.product_id);
      return { ...item, ...product };
    });
  }, [cart]);

  const removeItem = (item_id) => removeFromCart(item_id);
  const updateQty = (cart_item_id, type) => updateCartQty(cart_item_id, type);

  const subtotal = cartWithDetails.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const delivery = subtotal > 0 ? 20 : 0;
  const total = subtotal + delivery;

  return (
    <div className="min-h-screen bg-gray-100 p-4">

      {/* BACK BUTTON */}
  <button
  onClick={() => navigate(-1)}
  className="mb-4 px-4 py-2 bg-red-800 text-white rounded-xl shadow hover:bg-red-900 flex items-center justify-center gap-2"
>
  <span className="text-xl">←</span>
  Back
</button>

      <h1 className="text-4xl font-extrabold text-yellow-700 mb-6 text-center">
        Your Cart 🛒
      </h1>

      <div className="w-full bg-white p-6 shadow-xl">

        {/* Table */}
        <div className="space-y-4">
          {cartWithDetails.map((item) => (
            <div
              key={item.item_id}
              className="flex items-center bg-gray-50 p-4 rounded-xl shadow-sm border"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.item_name}
                className="w-24 h-24 rounded-xl object-cover mr-4"
              />

              {/* Info */}
              <div className="flex-1">
                <h2 className="font-bold text-xl">{item.item_name}</h2>
                <p className="text-yellow-700 font-semibold">{item.price} EGP</p>

                {/* Quantity */}
                <div className="flex items-center mt-2 gap-3">
                  <button
                    className="px-3 py-1 bg-red-700 text-white rounded-full"
                    onClick={() => updateQty(item.item_id, "dec")}
                  >
                    -
                  </button>

                  <span className="font-bold text-lg">{item.quantity}</span>

                  <button
                    className="px-3 py-1 bg-yellow-500 text-black rounded-full"
                    onClick={() => updateQty(item.item_id, "inc")}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Total */}
              <div className="font-bold text-lg mr-6">
                {item.price * item.quantity} EGP
              </div>

              {/* Delete */}
              <button
                onClick={() => removeItem(item.item_id)}
                className="text-red-600 font-extrabold text-xl hover:text-red-400"
              >
                ✖
              </button>
            </div>
          ))}

          {cart.length === 0 && (
            <p className="text-center text-gray-500 mt-6">
              Your cart is empty
            </p>
          )}
        </div>

        {/* Summary */}
        <div className="mt-8 bg-gray-50 p-6 rounded-xl shadow-inner border">
          <h2 className="text-3xl font-bold mb-4 text-yellow-700">
            Order Summary
          </h2>

          <div className="flex justify-between text-lg mb-2">
            <span>Subtotal</span> <span>{subtotal} EGP</span>
          </div>

          <div className="flex justify-between text-lg mb-2">
            <span>Delivery</span> <span>{delivery} EGP</span>
          </div>

          <div className="border-t mt-2 pt-2 flex justify-between text-xl font-bold">
            <span>Total</span> <span>{total} EGP</span>
          </div>

          {/* Checkout */}
          <button
            disabled={cart.length === 0}
            className={`w-full mt-6 py-3 font-bold text-xl rounded-xl 
              ${
                cart.length === 0
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-yellow-500 text-black hover:bg-yellow-400"
              }`}
            onClick={() => cart.length > 0 && navigate("/home/cart/checkout")}
          >
            Proceed to Checkout →
          </button>
        </div>
      </div>
    </div>
  );
}
