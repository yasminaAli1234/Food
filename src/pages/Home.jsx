import Footer from "@/components/Footer";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Category from "./Category";
import Navbar from "@/components/Navbar";

// -------------------- Review Mock Data (English) --------------------
const mockReviews = [
  { id: 1, rating: 5, comment: "Fantastic food experience! The delivery was very fast and the burger was hot and fresh. Best ordering app around." },
  { id: 2,rating: 4, comment: "The pizza was delicious but the price is a bit high. The quality is worth it though, I will definitely order again." },
  { id: 3, rating: 5, comment: "Excellent customer service and the 'Lava Cake' dessert was absolutely phenomenal. 5 stars without a doubt! ✨" },
  { id: 4,rating: 4.5, comment: "The salad was incredibly fresh and the drink arrived perfectly chilled. Highly recommend this place." },
  { id: 5,rating: 5, comment: "Incredible value for money! The classic cheeseburger is a must-try. Everything arrived on time." },
  { id: 6,rating: 4, comment: "I loved the Pepperoni Inferno! It was slightly spicy, exactly as advertised. Great job on the packaging." },
];


// -------------------- RatingStars --------------------
const RatingStars = ({ rating, color = "text-yellow-600", size = "text-xl" }) => {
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

// -------------------- MealCard (Updated with Navigation Logic) --------------------


// -------------------- ReviewCard Component --------------------
const ReviewCard = ({ review }) => {
    return (
        <div className="flex-shrink-0 w-80 lg:w-96 bg-yellow-600 backdrop-blur-sm rounded-xl p-6 shadow-2xl border-b-4 border-orange-600 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-[0_10px_30px_rgba(251,191,36,0.6)]">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <span className="text-2xl">👤</span>
                    <h4 className="text-lg font-bold text-gray-900">{review.name}</h4>
                </div>
                {/* Display Stars */}
                <RatingStars rating={review.rating} color="text-white" size="text-2xl" /> 
            </div>
            
            <p className="text-black text-base italic leading-relaxed text-left">
                "{review.comment}"
            </p>
        </div>
    );
};

// -------------------- CustomerReviews Section (Auto-Scrolling Slider) --------------------
const CustomerReviews = () => {
    return (
        <section id="reviews" className="mb-20 bg-red-800 py-16 px-4">
             <h2 className="text-4xl sm:text-5xl text-center font-extrabold mb-12 text-white drop-shadow-lg">
                What Our <span className="text-yellow-400">Customers</span> Say
            </h2>
            {/* Reviews Slider Container: hides the overflow */}
            <div className="overflow-hidden relative py-4">
                
                {/* Scroll track with duplicated content for continuous loop effect */}
                <div className="flex space-x-6 animate-scroll-reviews hover:pause-animation">
                    
                    {/* First set of reviews */}
                    {mockReviews.map(review => (
                        <ReviewCard key={review.id} review={review} />
                    ))}

                    {/* Duplicate the reviews to create a smooth, continuous loop */}
                    {mockReviews.map(review => (
                        <ReviewCard key={`dup-${review.id}`} review={review} />
                    ))}
                    
                </div>
            </div>
        </section>
    );
};


// -------------------- Home --------------------
export default function Home() {


 const navigate = useNavigate()
  const handleCartClick = () => {
    // toast.info("Opening your Shopping Cart!", { icon: "🛒" });
    navigate("/home/cart");
  };

    const handleLogout = () => {
    navigate("/login");
  };


  return (
    <div className="min-h-screen bg-white text-white relative">

      <ToastContainer position="bottom-right" autoClose={2000} theme="dark" />

      {/* Navbar */}
      <Navbar onLogout={handleLogout} onCartClick={handleCartClick} />

      <div className="">
          {/* Welcome/Hero Section */}
 <section
  className="relative w-full h-[100vh] flex items-center justify-center text-white"
  style={{
    backgroundImage:
      "url('https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg?auto=compress&cs=tinysrgb&w=1600')",
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
<div
  className="absolute inset-0"
  style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
></div>

  {/* Content */}
  <div className="relative max-w-4xl mx-auto px-6 text-center z-10">
    <h1 className="text-6xl font-extrabold leading-tight drop-shadow-2xl">
      Order <span className="text-yellow-600">The Flavor</span>,
      Fast Delivery <span className="text-yellow-400"></span>
    </h1>

    <p className="text-gray-200 text-xl mt-4 mb-10">
      Experience the perfect blend of spice and flavor.
      Fresh ingredients, unforgettable taste, delivered hot!
    </p>

    <div className="flex justify-center space-x-6">
      {/* Primary Button */}
      <button onClick={()=>navigate("/home/my-orders")} className="bg-yellow-600 hover:bg-orange-700 text-white px-10 py-4 rounded-full font-bold text-xl shadow-xl transition-all hover:scale-105 shadow-orange-500/50">
        View Orders
      </button>

      {/* Secondary Button */}
      <button onClick={()=>navigate("/home/menu")} className="bg-transparent border-2 border-yellow-400 text-yellow-400 px-10 py-4 rounded-full font-bold text-xl transition-all hover:bg-yellow-400 hover:text-black">
        View Menu
      </button>
    </div>
  </div>
</section>


          {/* --- Section Separator --- */}
          {/* <br className="border-orange-900 my-0" /> */}
<Category/>
          {/*Customer Reviews Section (Slider) */}
          <CustomerReviews />

          {/* --- Section Separator --- */}
    

{/* Delivery Section - 2 (Orange/Speed) */}

{/* <section
  className="mb-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center bg-gradient-to-r from-orange-600/80 to-yellow-400/20 py-16 px-6 rounded-3xl shadow-lg"
>
  <div className="flex justify-center order-2 md:order-1">
    <img
      src="https://images.pexels.com/photos/4393422/pexels-photo-4393422.jpeg?auto=compress&cs=tinysrgb&w=1600"
      className="w-72 sm:w-80 md:w-[400px] rounded-3xl shadow-2xl shadow-orange-500/30 hover:scale-105 transition-transform duration-300"
      alt="Fast Delivery"
    />
  </div>

  <div className="order-1 md:order-2 text-center md:text-left">
    <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4 leading-tight drop-shadow-md">
      Delivered with <span className="text-yellow-300">Rapid Speed</span> 🚀
    </h2>
    <p className="text-gray-100 text-lg mb-6">
      Our dedicated delivery team ensures your favorite meals reach your doorstep quickly and in perfect condition.
    </p>
    <button className="bg-yellow-300 hover:bg-yellow-400 text-gray-900 px-6 py-3 rounded-xl font-bold shadow-lg transition-all duration-300 hover:shadow-yellow-500/50 transform hover:scale-105">
      Check Delivery Zones
    </button>
  </div>
</section> */}
      <Footer />
      </div>

      {/* Footer (Using the external component) */}

      
      {/* Global CSS (Animations) */}
      <style>{`
        .custom-scrollbar-orange::-webkit-scrollbar { height: 8px; }
        .custom-scrollbar-orange::-webkit-scrollbar-thumb { background-color: #f97316; border-radius: 4px; } /* Orange */
        .custom-scrollbar-orange::-webkit-scrollbar-track { background-color: #0a0a0a; } /* Black */
        
        @keyframes float-up {
          0% { transform: translateY(0) scale(1); opacity: 1; }
          50% { transform: translateY(-20px) scale(1.2); opacity: 0.8; }
          100% { transform: translateY(-40px) scale(1); opacity: 0; }
        }
        .animate-float-up { animation: float-up 0.8s ease-out forwards; }

        @keyframes pulse-slow-orange {
          0%, 100% { box-shadow: 0 0 25px rgba(255, 140, 0, 0.5); } /* Orange Shadow */
          50% { box-shadow: 0 0 40px rgba(255, 140, 0, 0.8); }
        }
        .animate-pulse-slow-orange { animation: pulse-slow-orange 3s infinite ease-in-out; }

        @keyframes shake-slow {
          0%, 100% { transform: rotate(0deg); }
          20%, 60% { transform: rotate(-3deg); }
          40%, 80% { transform: rotate(3deg); }
        }
        .animate-shake-slow { animation: shake-slow 5s infinite; }
        
        /* ⭐️ Auto-Scroll Animation */
        @keyframes scroll-reviews {
            from { transform: translateX(0); }
            /* This value must match the total width of one set of cards including spacing */
            to { transform: translateX(calc(-100% - (6 * 1.5rem))); } 
        }
        
        .animate-scroll-reviews {
            animation: scroll-reviews 60s linear infinite; /* Adjust time for desired speed */
            will-change: transform; 
        }
        
        .hover\:pause-animation:hover {
            animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}