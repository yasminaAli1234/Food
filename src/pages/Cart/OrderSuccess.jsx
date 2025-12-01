import React from "react";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function MyOrders({ orders }) {
  const navigate = useNavigate();

  const handleCancel = (order_id) => {
    toast.info(`Order #${order_id} cancelled!`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-8 flex flex-col items-center">

      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="self-start mb-6 bg-red-800 text-white px-4 py-2 rounded-xl shadow hover:bg-red-700 transition-all"
      >
        ← Back
      </button>

      <h1 className="text-4xl font-extrabold text-red-900 mb-10 tracking-wide">
        My Orders
      </h1>

      <div className="w-full max-w-6xl space-y-10">
        {orders.length === 0 && (
          <p className="text-center text-gray-600 text-lg mt-6">
            No orders yet
          </p>
        )}

        {orders.map((order) => {
          const mergedItems = order.items.reduce((acc, item) => {
            const existing = acc.find((i) => i.item_id === item.item_id);
            if (existing) {
              existing.quantity += item.quantity;
            } else {
              acc.push({ ...item });
            }
            return acc;
          }, []);

          return (
            <div
              key={order.order_id}
              className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-[0px_8px_20px_rgba(0,0,0,0.1)] border border-gray-200"
            >
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-red-900 mb-1">
                    Order #{order.order_id}
                  </h2>

                  <p className="text-gray-700 font-medium">
                    Date: {order.order_date}
                    <span className="mx-2">|</span>
                    Status:{" "}
                    <span
                      className={`font-bold ${
                        order.status === "Completed"
                          ? "text-green-700"
                          : order.status === "Pending"
                          ? "text-yellow-600"
                          : "text-red-700"
                      }`}
                    >
                      {order.status}
                    </span>
                  </p>

                  <p className="text-gray-700 font-medium">
                    Payment: {order.payment_method} ({order.payment_status})
                  </p>
                </div>

                {order.status === "Pending" && (
                  <button
                    onClick={() => handleCancel(order.order_id)}
                    className="bg-red-800 text-white px-6 py-2 rounded-xl text-sm font-semibold shadow-md hover:bg-red-700 transition-all"
                  >
                    Cancel
                  </button>
                )}
              </div>

              {/* ITEMS IN GRID  */}
              <div className="border-t pt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {mergedItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between text-gray-800 font-semibold bg-gray-50 px-4 py-3 rounded-2xl shadow-sm"
                  >
                    <span>{item.item_name} × {item.quantity}</span>
                    <span>{item.price * item.quantity} EGP</span>
                  </div>
                ))}
              </div>

              <div className="border-t mt-6 pt-4 flex justify-between text-xl font-extrabold text-red-900">
                <span>Total</span>
                <span>{order.total} EGP</span>
              </div>
            </div>
          );
        })}
      </div>

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}
