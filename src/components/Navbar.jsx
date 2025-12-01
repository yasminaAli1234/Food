import React from 'react'

const Navbar = ({ onLogout, onCartClick }) => {
  return (
    <nav className="w-full flex justify-between items-center 
      bg-red-800 p-2 px-6 shadow-xl">

      {/* Logo */}
      <div className="flex items-end leading-none">

        <span className="text-4xl text-yellow-600 font-extrabold">Yummy</span>
        <span className="text-yellow-200 text-xs ml-1 font-semibold tracking-widest">FOOD</span>
      </div>

      {/* Actions */}
      <div className="flex items-center space-x-5">

        {/* Cart Icon */}
        <button
          onClick={onCartClick}

          className="text-white hover:text-orange-400 text-2xl p-1 transition-all hover:scale-105 relative"
          title="View Cart"
        >
          🛒
          <span className="absolute top-0 right-0 px-1.5 py-0.5 text-xs font-bold text-white bg-orange-500 rounded-full">
            3
          </span>
        </button>

        {/* Logout */}
        <button
          onClick={onLogout}
          className="text-white bg-yellow-600 hover:bg-red-600 px-4 py-2 rounded-lg font-medium transition-all"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};
export default Navbar;