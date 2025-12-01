import React, { useState } from "react";
import jsPDF from "jspdf";

const Menu = () => {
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
const categoriesData = [
  { id: 1, name: "All Dishes", icon: "🍽️", image: "https://images.pexels.com/photos/1032473/pexels-photo-1032473.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 2, name: "Burgers", icon: "🍔", image: "https://images.pexels.com/photos/1556688/pexels-photo-1556688.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 3, name: "Pizzas", icon: "🍕", image: "https://images.pexels.com/photos/3157551/pexels-photo-3157551.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 4, name: "Desserts", icon: "🍰", image: "https://images.pexels.com/photos/13017777/pexels-photo-13017777.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 5, name: "Drinks", icon: "🥤", image: "https://images.pexels.com/photos/616839/pexels-photo-616839.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 6, name: "Salads", icon: "🥗", image: "https://images.pexels.com/photos/406152/pexels-photo-406152.jpeg?auto=compress&cs=tinysrgb&w=600" },
];

  const [selectedCategory, setSelectedCategory] = useState(1); // 1 = All Dishes

  const filteredItems =
    selectedCategory === 1
      ? food_items
      : food_items.filter(item => item.category_id === selectedCategory);

  const generatePDF = () => {
    const doc = new jsPDF();
    let y = 10;
    filteredItems.forEach(item => {
      doc.setFontSize(14);
      doc.text(item.item_name, 10, y);
      y += 6;
      doc.setFontSize(10);
      doc.text(item.description, 10, y);
      y += 6;
      const priceText = item.discount
        ? `Price: $${item.price} (-$${item.discount})`
        : `Price: $${item.price}`;
      doc.text(priceText, 10, y);
      y += 10;
    });
    doc.save("menu.pdf");
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Categories */}
      <div className="flex gap-4 mb-6 overflow-x-auto">
        {categoriesData.map(cat => (
          <button
            key={cat.id}
            className={`px-4 py-2 rounded-full font-bold transition-all ${
              selectedCategory === cat.id
                ? "bg-red-800 text-white"
                : "bg-yellow-600 text-black"
            }`}
            onClick={() => setSelectedCategory(cat.id)}
          >
            {cat.icon} {cat.name}
          </button>
        ))}
      </div>

      {/* Food Items */}
      <div className="grid md:grid-cols-2 gap-6">
        {filteredItems.map(item => (
          <div
            key={item.item_id}
            className="flex gap-4 border rounded-lg p-4 shadow-lg hover:scale-105 transition-all"
          >
            <img
              src={item.image}
              alt={item.item_name}
              className="w-32 h-32 object-cover rounded-lg"
            />
            <div>
              <h3 className="text-xl font-bold text-red-800">{item.item_name}</h3>
              <p className="text-gray-700">{item.description}</p>
              <p className="mt-2 font-semibold text-yellow-600">
                ${item.price.toFixed(2)}
                {item.discount > 0 && (
                  <span className="line-through ml-2 text-red-500">
                    ${item.discount.toFixed(2)}
                  </span>
                )}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Download PDF */}
      <div className="mt-6">
        <button
          className="bg-red-800 text-white px-6 py-3 rounded-lg font-bold hover:bg-red-700 transition-all"
          onClick={generatePDF}
        >
          Download Menu as PDF
        </button>
      </div>
    </div>
  );
};

export default Menu;
