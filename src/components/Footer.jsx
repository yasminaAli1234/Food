import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-red-800 pt-10 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">

          {/* Column 1: Logo and Contact */}
          <div>
            <div className="flex items-end leading-none mb-4">
              <span className="text-3xl text-yellow-600 font-extrabold">Yummy</span>
              <span className="text-white text-xs ml-1 font-semibold tracking-widest">FOOD</span>
            </div>
            <p className="text-gray-200 text-sm mb-4">
              The fastest food delivery to your doorstep. Always fresh, always delicious.
            </p>
            <p className="text-gray-200 text-sm">123 Fire St, Spicy City 📍</p>
            <p className="text-gray-200 text-sm">support@yummyfood.com</p>
            <p className="text-gray-200 text-sm">+123 456 7890 📞</p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-yellow-600 mb-4 border-b border-yellow-500 pb-1">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-200 hover:text-yellow-400 transition-colors">Home</a></li>
              <li><a href="#categories" className="text-gray-200 hover:text-yellow-400 transition-colors">Categories</a></li>
              <li><a href="#meals" className="text-gray-200 hover:text-yellow-400 transition-colors">Menu</a></li>
              <li><a href="#contact" className="text-gray-200 hover:text-yellow-400 transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Column 3: Hot Meals */}
          <div>
            <h3 className="text-lg font-bold text-yellow-600 mb-4 border-b border-yellow-500 pb-1">Hot Meals</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-200 hover:text-white transition-colors">Fiery Burger 🍔</a></li>
              <li><a href="#" className="text-gray-200 hover:text-white transition-colors">Pepperoni Inferno 🍕</a></li>
              <li><a href="#" className="text-gray-200 hover:text-white transition-colors">Lava Cake 🍰</a></li>
              <li><a href="#" className="text-gray-200 hover:text-white transition-colors">Fresh Mojito 🥤</a></li>
            </ul>
          </div>

          {/* Column 4: Social & Payment */}
          <div>
            <h3 className="text-lg font-bold text-yellow-600 mb-4 border-b border-yellow-500 pb-1">Follow Us</h3>
            <div className="flex space-x-4 text-3xl mb-6">
              <a href="#" className="text-white hover:text-blue-500 transition-colors">📘</a>
              <a href="#" className="text-white hover:text-pink-600 transition-colors">📸</a>
              <a href="#" className="text-white hover:text-red-500 transition-colors">▶️</a>
              <a href="#" className="text-white hover:text-cyan-400 transition-colors">🐦</a>
            </div>

            <h3 className="text-lg font-bold text-yellow-600 mb-2">We Accept</h3>
            <div className="flex space-x-2 text-3xl">
              <span className="text-white">💳</span>
              <span className="text-white">🅿️</span>
              <span className="text-white">💵</span>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-8 pt-4 border-t border-red-700 text-center">
          <p className="text-gray-300 text-sm">
            &copy; {new Date().getFullYear()} Yummy Food. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
