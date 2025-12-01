// ---------------------- Users ----------------------
export const users = [
  {
    id: 1,
    name: "Yasmin Ali",
    email: "yasmin@example.com",
  }
];

// ---------------------- Products ----------------------
export const products = [
  { id: 1, name: "Cheese Burger", price: 120, image: "/imgs/burger.jpg", category: "Burgers" },
  { id: 2, name: "Chicken Pizza", price: 180, image: "/imgs/pizza.jpg", category: "Pizza" },
  { id: 3, name: "French Fries", price: 50, image: "/imgs/fries.jpg", category: "Sides" },
];

// ---------------------- Cart Items ----------------------
export let cart = [
  // { cart_item_id: 1, user_id: 1, product_id: 2, quantity: 1, created_at: "2025-11-30" },
];

// ---------------------- Reviews ----------------------
export const reviews = [
  // { review_id: 1, user_id: 1, product_id: 2, rating: 4, comment: "Great pizza!", review_date: "2025-11-29" }
];

// ---------------------- Orders ----------------------
export let orders = [
  // { order_id: 1, user_id: 1, total_price: 350, status: "completed", created_at: "2025-11-30" }
];

// ---------------------- Order Items ----------------------
export let orderItems = [
  // { order_item_id: 1, order_id: 1, product_id: 2, quantity: 2, price: 180 }
];

// ---------------------- Fake API Functions ----------------------
export const FakeAPI = {
  getCart: () => cart,

  addToCart: (product_id) => {
    const exist = cart.find((c) => c.product_id === product_id);
    if (exist) exist.quantity++;
    else {
      cart.push({
        cart_item_id: Date.now(),
        user_id: 1,
        product_id,
        quantity: 1,
        created_at: new Date().toISOString(),
      });
    }
    return cart;
  },

  removeFromCart: (id) => {
    cart = cart.filter((item) => item.cart_item_id !== id);
    return cart;
  },

  checkout: () => {
    const order_id = Date.now();

    const total = cart.reduce((acc, item) => {
      const p = products.find((x) => x.id === item.product_id);
      return acc + p.price * item.quantity;
    }, 0);

    // Create order
    orders.push({
      order_id,
      user_id: 1,
      total_price: total,
      status: "pending",
      created_at: new Date().toISOString(),
    });

    // Add order items
    cart.forEach((item) => {
      orderItems.push({
        order_item_id: Date.now() + Math.random(),
        order_id,
        product_id: item.product_id,
        quantity: item.quantity,
        price: products.find((p) => p.id === item.product_id).price,
      });
    });

    cart = []; // Empty cart after checkout

    return { order_id, total };
  },

  addReview: (product_id, rating, comment) => {
    reviews.push({
      review_id: Date.now(),
      user_id: 1,
      product_id,
      rating,
      comment,
      review_date: new Date().toISOString(),
    });
    return reviews;
  },
};
