// import { useCart } from './Context/CartContext';
import { useCart } from '../Context/CartContext';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Category = () => {
  
const { addToCart } = useCart();
  // -------------------- Updated Categories Mock Data --------------------
const categoriesData = [
  { id: 1, name: "All Dishes", icon: "🍽️", image: "https://images.pexels.com/photos/1032473/pexels-photo-1032473.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 2, name: "Burgers", icon: "🍔", image: "https://images.pexels.com/photos/1556688/pexels-photo-1556688.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 3, name: "Pizzas", icon: "🍕", image: "https://images.pexels.com/photos/3157551/pexels-photo-3157551.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 4, name: "Desserts", icon: "🍰", image: "https://images.pexels.com/photos/13017777/pexels-photo-13017777.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 5, name: "Drinks", icon: "🥤", image: "https://images.pexels.com/photos/616839/pexels-photo-616839.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 6, name: "Salads", icon: "🥗", image: "https://images.pexels.com/photos/406152/pexels-photo-406152.jpeg?auto=compress&cs=tinysrgb&w=600" },
];

// -------------------- Updated Food Items Mock Data (API Structure) --------------------
const food_items = [
  { 
    item_id: 101, 
    category_id: 2, 
    item_name: "Fiery Burger", 
    description: "Our signature spicy beef burger with jalapeños, pepper jack cheese, and special fiery sauce.", 
    price: 15.99, 
    discount: 0, 
    rating: 4.8, 
    image: "https://images.pexels.com/photos/1556688/pexels-photo-1556688.jpeg?auto=compress&cs=tinysrgb&w=600",
    created_at: "2024-01-15T10:00:00Z"
  },
  { 
    item_id: 102, 
    category_id: 3, 
    item_name: "Pepperoni Inferno", 
    description: "Classic Italian pizza topped with spicy pepperoni slices and extra mozzarella cheese.", 
    price: 22.50, 
    discount: 2.50, 
    rating: 4.5, 
    image: "https://images.pexels.com/photos/3157551/pexels-photo-3157551.jpeg?auto=compress&cs=tinysrgb&w=600",
    created_at: "2024-02-20T12:30:00Z"
  },
  { 
    item_id: 103, 
    category_id: 4, 
    item_name: "Lava Cake", 
    description: "Warm chocolate cake with a molten chocolate center, served with vanilla ice cream.", 
    price: 8.00, 
    discount: 0, 
    rating: 4.9, 
    image: "https://images.pexels.com/photos/13017777/pexels-photo-13017777.jpeg?auto=compress&cs=tinysrgb&w=600",
    created_at: "2024-03-01T15:45:00Z"
  },
  { 
    item_id: 104, 
    category_id: 2, 
    item_name: "Classic Cheeseburger", 
    description: "A timeless classic featuring a beef patty, cheddar cheese, pickles, and our house sauce.", 
    price: 12.00, 
    discount: 1.00, 
    rating: 4.3, 
    image: "https://images.pexels.com/photos/18884961/pexels-photo-18884961/free-photo-of-cheeseburger-with-french-fries.jpeg?auto=compress&cs=tinysrgb&w=600",
    created_at: "2024-04-10T09:10:00Z"
  },
  { 
    item_id: 105, 
    category_id: 3, 
    item_name: "Margherita Classic", 
    description: "Simple yet perfect: tomato sauce, fresh mozzarella, basil, and a drizzle of olive oil.", 
    price: 18.00, 
    discount: 0, 
    rating: 4.6, 
    image: "https://images.pexels.com/photos/1166120/pexels-photo-1166120.jpeg?auto=compress&cs=tinysrgb&w=600",
    created_at: "2024-05-05T11:20:00Z"
  },
  { 
    item_id: 106, 
    category_id: 5, 
    item_name: "Fresh Mojito", 
    description: "A refreshing blend of mint, lime, sugar, soda water, and ice.", 
    price: 6.50, 
    discount: 0.50, 
    rating: 4.7, 
    image: "https://images.pexels.com/photos/616839/pexels-photo-616839.jpeg?auto=compress&cs=tinysrgb&w=600",
    created_at: "2024-06-12T14:05:00Z"
  },
  { 
    item_id: 107, 
    category_id: 6, 
    item_name: "Caesar Salad", 
    description: "Crisp romaine lettuce and croutons dressed with Parmesan cheese, lemon juice, olive oil, and egg.", 
    price: 10.99, 
    discount: 0, 
    rating: 4.2, 
    image: "https://images.pexels.com/photos/406152/pexels-photo-406152.jpeg?auto=compress&cs=tinysrgb&w=600",
    created_at: "2024-07-25T16:50:00Z"
  },
];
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


const MealCard = ({ food_item }) => {
  const [quantity, setQuantity] = useState(1);
  const [floating, setFloating] = useState(false);
  const navigate = useNavigate();

  // Calculate final price after discount
  const finalPrice = food_item.price - food_item.discount;


const handleAddToCart = (e) => {
  e.stopPropagation();
  addToCart(food_item, quantity); // <--- فعلنا إضافة الكارت
  toast.success(`${quantity} × ${food_item.item_name} added to cart!`);
  setFloating(true);
  setTimeout(() => setFloating(false), 800);
  setQuantity(1);
};

  
  // Logic to navigate to the details page, passing the item data
  const handleViewDetails = () => {
    navigate(`/item/${food_item.item_id}`, { state: { item: food_item } });
  };

  return (
    <div 
        className="relative bg-gray-900/90 backdrop-blur-sm rounded-xl p-3 border border-orange-800 shadow-2xl hover:shadow-[0_0_25px_rgba(251,146,60,0.5)] transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
        onClick={handleViewDetails} // Full card click triggers navigation
    >
      {floating && (
        <div className="absolute -top-4 right-3 animate-float-up text-3xl z-10">🛒</div>
      )}

      {/* Discount Badge */}
      {food_item.discount > 0 && (
          <div className="absolute top-2 right-2 bg-red-600 text-white font-extrabold text-xs px-2 py-1 rounded-full shadow-lg z-10">
              {food_item.discount.toFixed(2)}$ OFF!
          </div>
      )}

      <div className="relative h-40 mb-3 overflow-hidden rounded-lg">
        <img
          src={food_item.image}
          alt={food_item.item_name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        <div className="absolute top-2 left-2 bg-yellow-600 text-gray-900 font-extrabold text-lg px-3 py-1 rounded-md shadow-lg animate-pulse-slow-orange">
          {finalPrice.toFixed(2)}$
          {food_item.discount > 0 && (
             <span className="ml-2 text-sm text-gray-900 line-through opacity-70">
                 {food_item.price.toFixed(2)}$
             </span>
          )}
        </div>
      </div>

      <h3 className="text-lg font-bold text-white mb-1 truncate">{food_item.item_name}</h3>
      {/* Short description preview */}
      <p className="text-gray-400 text-xs mb-2 h-8 overflow-hidden">{food_item.description.substring(0, 50)}...</p> 
      
      <div className="flex justify-between items-center mb-4">
        <RatingStars rating={food_item.rating} color="text-yellow-500" size="text-sm" /> 
        <span className="text-gray-400 text-sm">({food_item.rating.toFixed(1)})</span>
      </div>

      <div className="flex justify-between items-center gap-2" onClick={(e) => e.stopPropagation()}> 
        <div className="flex items-center bg-black/50 border border-orange-600 rounded-lg p-1">
          <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="text-orange-500 w-7 h-7 font-bold text-md hover:bg-orange-900/50 rounded transition-colors">-</button>
          <span className="text-white w-6 text-center text-sm font-semibold">{quantity}</span>
          <button onClick={() => setQuantity(q => q + 1)} className="text-orange-500 w-7 h-7 font-bold text-md hover:bg-orange-900/50 rounded transition-colors">+</button>
        </div>
        <button onClick={handleAddToCart} className="flex-grow p-2 bg-yellow-500 hover:bg-yellow-600 text-black font-extrabold rounded-lg transition-all shadow-md hover:shadow-lg hover:scale-[1.03]">
          Add 🍊
        </button>
      </div>
    </div>
  );
};

  const [selectedCategory, setSelectedCategory] = useState(categoriesData[0].id);

  // Filtering logic uses 'food_items' and 'category_id'
  const filteredFoodItems = food_items.filter(item =>
    selectedCategory === categoriesData[0].id || item.category_id === selectedCategory
  );


  return (
    <div>
      {/* Categories */}
<section id="categories" className="py-4 px-4 bg-white">
  {/* Section Title */}
  <h2 className="text-4xl sm:text-5xl text-center font-extrabold mb-12 text-gray-800 leading-tight">
    <span className="text-red-800">Discover</span> Our Delicious Categories
  </h2>

  {/* Categories Grid/Carousel */}
  <div className="flex overflow-x-auto space-x-4 p-2 pb-6 justify-center">
    {categoriesData.map((category) => {
      const isSelected = category.id === selectedCategory;
      return (
        <div
          key={category.id}
          onClick={() => setSelectedCategory(category.id)}
          className={`flex-shrink-0 flex flex-col items-center justify-center w-24 h-24 sm:w-32 sm:h-32 p-3 rounded-full cursor-pointer
                      transition-all duration-300 transform relative overflow-hidden group
                      ${
                        isSelected
                          ? "bg-red-600 scale-105 shadow-lg shadow-red-400/40"
                          : "bg-white border border-gray-400 shadow-sm hover:shadow-md hover:scale-105"
                      }`}
        >
          {/* Category Icon */}
          <span
            className={`text-3xl sm:text-5xl relative z-10
                        ${isSelected ? "text-white" : "text-gray-800"}
                        transition-colors duration-300`}
          >
            {category.icon}
          </span>

          {/* Category Name - يظهر فقط على الشاشات الكبيرة */}
          <p
            className={`font-semibold text-center text-xs sm:text-sm mt-1 sm:mt-2 relative z-10
                        ${isSelected ? "text-white" : "text-gray-700"}
                        transition-colors duration-300
                        hidden sm:block`}
          >
            {category.name}
          </p>
        </div>
      );
    })}
  </div>
</section>

{/* Food Items Grid */}
<section id="meals" className="py-16 px-4 bg-white">
  <h2 className="text-4xl sm:text-5xl text-center font-extrabold mb-12 text-gray-800 leading-tight">
    <span className="text-red-800">
      {categoriesData.find((c) => c.id === selectedCategory)?.name}
    </span>{" "}
    Selection
  </h2>

  {filteredFoodItems.length > 0 ? (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {filteredFoodItems.map((item) => (
        <div
          key={item.item_id}
          className="bg-gradient-to-br from-black via-red-900 to-red-800 
                     rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 
                     transform hover:scale-105 overflow-hidden"
        >
          <MealCard food_item={item} />
        </div>
      ))}
    </div>
  ) : (
    <p className="text-center text-gray-400 text-lg mt-10">
      No items found in this category.
    </p>
  )}
</section>

    </div>
  )
}

export default Category
