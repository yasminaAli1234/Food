// src/pages/ItemDetailsPage.jsx 

import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";

// -------------------- RatingStars Component --------------------
// (Duplicated here for simplicity, ideally imported from a shared component file)
const RatingStars = ({ rating, color = "text-yellow-500", size = "text-xl" }) => {
    const fullStars = Math.floor(rating);
    const stars = [];

    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            stars.push(<span key={i} className={color}>★</span>);
        } else if (i === fullStars && (rating - fullStars) > 0.3) {
            stars.push(<span key={i} className={color}>★</span>);
        } else {
            stars.push(<span key={i} className="text-gray-400">★</span>);
        }
    }
    return <div className={`flex items-center ${size}`}>{stars}</div>;
};

export default function Description() {
    const location = useLocation();
    const navigate = useNavigate();

    // Retrieve the food item data passed from the Home page via state
    const food_item = location.state?.item;

    if (!food_item) {
        // Fallback if item data is missing
        return (
            <div className="min-h-screen bg-black text-white p-20 text-center flex flex-col items-center justify-center">
                <h2 className="text-4xl text-red-500 mb-4 font-bold">Item Not Found 😔</h2>
                <p className="text-gray-400 text-lg">Item data is unavailable. Please return to the menu.</p>
                <button 
                    onClick={() => navigate('/')} 
                    className="mt-8 bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-full font-bold transition-all shadow-xl"
                >
                    Go to Home Page
                </button>
            </div>
        );
    }

    const [quantity, setQuantity] = useState(1);
    const finalPrice = food_item.price - food_item.discount;

    const handleAddToCart = () => {
        toast.success(`${quantity} x ${food_item.item_name} added to cart!`, { icon: "🛒" });
        setQuantity(1);
    };
    
    // Format the date
    const formattedDate = new Date(food_item.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

    return (
        <div className="min-h-screen bg-black text-white relative pt-24 pb-10 px-4 sm:px-8">
            <ToastContainer position="bottom-right" autoClose={2000} theme="dark" />
            
            {/* Back Button */}
            <button 
                onClick={() => navigate(-1)} 
                className="absolute top-6 left-6 text-orange-500 text-3xl hover:text-orange-400 transition-colors z-10 p-2 bg-gray-900 rounded-full shadow-lg"
                title="Go Back"
            >
                ⬅️
            </button>

            <div className="max-w-6xl mx-auto bg-gray-900/90 rounded-2xl shadow-2xl p-6 lg:p-10 border border-orange-800">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
                    
                    {/* --- Image & Metadata Column --- */}
                    <div className="flex flex-col space-y-6">
                        <div className="relative h-96 overflow-hidden rounded-xl shadow-xl border-4 border-orange-600">
                            <img 
                                src={food_item.image} 
                                alt={food_item.item_name} 
                                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                            />
                            {/* Discount Badge */}
                            {food_item.discount > 0 && (
                                <div className="absolute top-4 right-4 bg-red-600 text-white font-extrabold text-lg px-4 py-2 rounded-full shadow-2xl z-10 animate-pulse">
                                    SAVE {food_item.discount.toFixed(2)}$
                                </div>
                            )}
                        </div>
                        
                        {/* Rating and Creation Date */}
                        <div className="flex justify-around items-center bg-gray-800 p-4 rounded-lg shadow-inner">
                            <div className="flex flex-col items-center">
                                <span className="text-gray-400 text-sm">Rating</span>
                                <RatingStars rating={food_item.rating} color="text-yellow-500" size="text-2xl" />
                                <span className="text-white font-bold text-lg">{food_item.rating.toFixed(1)} / 5</span>
                            </div>
                            
                            <div className="flex flex-col items-center">
                                <span className="text-gray-400 text-sm">Category ID</span>
                                <p className="text-white font-bold text-lg bg-orange-600/20 px-3 py-1 rounded-full mt-1">ID {food_item.category_id}</p>
                            </div>
                            
                            <div className="flex flex-col items-center">
                                <span className="text-gray-400 text-sm">Created At</span>
                                <p className="text-white font-bold text-lg mt-1">{formattedDate}</p>
                            </div>
                        </div>
                    </div>

                    {/* --- Description & Action Column --- */}
                    <div className="flex flex-col space-y-6">
                        <h1 className="text-5xl font-extrabold text-orange-500 mb-2 leading-tight border-b border-yellow-500/50 pb-2">
                            {food_item.item_name}
                        </h1>

                        {/* Price */}
                        <div className="text-5xl font-extrabold text-white">
                            <span className="text-yellow-500">{finalPrice.toFixed(2)}$</span>
                            {food_item.discount > 0 && (
                                <span className="ml-4 text-2xl text-gray-400 line-through">
                                    {food_item.price.toFixed(2)}$
                                </span>
                            )}
                        </div>

                        {/* Description */}
                        <h3 className="text-2xl font-bold text-white mt-4 border-b border-orange-700 pb-2">
                            Full Description
                        </h3>
                        <p className="text-gray-300 text-lg leading-relaxed bg-gray-800/50 p-4 rounded-lg">
                            {food_item.description}
                        </p>
                        
                        {/* Quantity Selector */}
                        <div className="flex items-center space-x-6 pt-4">
                            <span className="text-xl font-bold text-white">Quantity:</span>
                            <div className="flex items-center bg-black/50 border border-orange-600 rounded-lg p-1">
                                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="text-orange-500 w-12 h-12 font-bold text-2xl hover:bg-orange-900/50 rounded transition-colors">-</button>
                                <span className="text-white w-10 text-center text-2xl font-semibold">{quantity}</span>
                                <button onClick={() => setQuantity(q => q + 1)} className="text-orange-500 w-12 h-12 font-bold text-2xl hover:bg-orange-900/50 rounded transition-colors">+</button>
                            </div>
                        </div>
                        
                        {/* Add to Cart Button */}
                        <button 
                            onClick={handleAddToCart} 
                            className="w-full p-4 bg-yellow-500 hover:bg-yellow-600 text-black font-extrabold text-2xl rounded-lg transition-all shadow-xl mt-6 hover:scale-[1.01]"
                        >
                            Add to Cart for { (finalPrice * quantity).toFixed(2) }$ 🛒
                        </button>
                    </div>
                </div>
            </div>
            
            <div className="mt-16 text-center">
                <p className="text-gray-500">Prepared with the freshest ingredients to guarantee quality.</p>
            </div>
            
            {/* Global CSS (Animations) */}
            <style>{`
                @keyframes pulse {
                    0%, 100% { transform: scale(1); opacity: 1; }
                    50% { transform: scale(1.05); opacity: 0.9; }
                }
                .animate-pulse { animation: pulse 1.5s infinite ease-in-out; }
            `}</style>
        </div>
    );
}