import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { products as productData } from "../data/products";

const AppContext = createContext();

export const MAX_PRICE = 6000;

const load = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

export const AppProvider = ({ children }) => {
  const [products] = useState(productData);
  const [cart, setCart] = useState(() => load("cart", []));
  const [wishlist, setWishlist] = useState(() => load("wishlist", []));
  const [users, setUsers] = useState(() => load("users", []));
  const [user, setUser] = useState(() => load("user", null));
  const [orders, setOrders] = useState(() => load("orders", []));

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [sort, setSort] = useState("default");

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  const addToCart = (product, quantity = 1) => {
    const existing = cart.find((item) => item.id === product.id);
    const currentQty = existing ? existing.quantity : 0;

    if (currentQty >= product.stock) {
      toast.warning("No more stock available!");
      return;
    }

    const newQty = Math.min(currentQty + quantity, product.stock);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, quantity: newQty } : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: newQty }]);
    }
    toast.success(`${product.name} added to cart`);
  };

  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id && item.quantity < item.stock
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
    toast.info("Removed from cart");
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 0 ? 60 : 0;
  const total = subtotal + shipping;

  const isInWishlist = (id) => wishlist.some((item) => item.id === id);

  const toggleWishlist = (product) => {
    if (isInWishlist(product.id)) {
      setWishlist(wishlist.filter((item) => item.id !== product.id));
      toast.info("Removed from wishlist");
    } else {
      setWishlist([...wishlist, product]);
      toast.success("Added to wishlist");
    }
  };

  const removeFromWishlist = (id) => {
    setWishlist(wishlist.filter((item) => item.id !== id));
    toast.info("Removed from wishlist");
  };

  const moveToCart = (product) => {
    addToCart(product, 1);
    setWishlist(wishlist.filter((item) => item.id !== product.id));
  };

  const register = ({ name, email, password }) => {
    const exists = users.find((u) => u.email === email);
    if (exists) {
      toast.error("An account with this email already exists");
      return false;
    }
    setUsers([...users, { id: Date.now(), name, email, password }]);
    toast.success("Registration successful! Please log in");
    return true;
  };

  const login = ({ email, password }) => {
    const found = users.find(
      (u) => u.email === email && u.password === password
    );
    if (!found) {
      toast.error("Invalid email or password");
      return false;
    }
    setUser({ id: found.id, name: found.name, email: found.email });
    toast.success(`Welcome, ${found.name}!`);
    return true;
  };

  const logout = () => {
    setUser(null);
    toast.info("Logged out successfully");
  };

  const placeOrder = (customer) => {
    const order = {
      orderId: "ORD" + Math.floor(100000 + Math.random() * 900000),
      items: cart,
      subtotal,
      shipping,
      total,
      customer,
      userEmail: user ? user.email : customer.email,
      date: new Date().toLocaleString(),
    };
    setOrders([order, ...orders]);
    setCart([]);
    return order;
  };

  const resetFilters = () => {
    setSearch("");
    setCategory("All");
    setMaxPrice(MAX_PRICE);
    setSort("default");
  };

  const filteredProducts = useMemo(() => {
    let list = products.filter((p) => {
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
      const matchCategory = category === "All" || p.category === category;
      const matchPrice = p.price <= maxPrice;
      return matchSearch && matchCategory && matchPrice;
    });

    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);

    return list;
  }, [products, search, category, maxPrice, sort]);

  const value = {
    products,
    filteredProducts,
    cart,
    cartCount,
    subtotal,
    shipping,
    total,
    addToCart,
    increaseQty,
    decreaseQty,
    removeFromCart,
    clearCart,
    wishlist,
    isInWishlist,
    toggleWishlist,
    removeFromWishlist,
    moveToCart,
    user,
    register,
    login,
    logout,
    orders,
    placeOrder,
    search,
    setSearch,
    category,
    setCategory,
    maxPrice,
    setMaxPrice,
    sort,
    setSort,
    resetFilters,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => useContext(AppContext);