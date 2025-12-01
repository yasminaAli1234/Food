import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/cart_items").then(res => {
      setCart(res.data);
    });
  }, []);

  const deleteItem = async (id) => {
    await axios.delete(`http://localhost:5000/cart_items/${id}`);
    setCart(cart.filter(item => item.cart_item_id !== id));
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Your Cart</h1>

      {cart.map((item) => (
        <div key={item.cart_item_id} className="p-4 border mb-3 rounded">
          <p>Product ID: {item.product_id}</p>
          <p>Quantity: {item.quantity}</p>

          <button
            onClick={() => deleteItem(item.cart_item_id)}
            className="bg-red-500 text-white p-2 rounded"
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}
