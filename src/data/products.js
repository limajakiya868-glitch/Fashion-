const img = (seed) => `https://picsum.photos/seed/${seed}/500/600`;

const gallery = (seed) => [img(seed), img(seed + "-2"), img(seed + "-3")];

export const categories = ["Men", "Women", "Kids", "Footwear", "Accessories"];

export const products = [
  { id: 1, name: "Premium T-Shirt", category: "Men", price: 850, oldPrice: 1200, image: img("tshirt"), images: gallery("tshirt"), rating: 4.5, stock: 20, description: "Premium soft cotton t-shirt, comfortable for everyday wear.", featured: true },
  { id: 2, name: "Classic Formal Shirt", category: "Men", price: 1450, oldPrice: 1900, image: img("formalshirt"), images: gallery("formalshirt"), rating: 4.3, stock: 15, description: "Classic formal shirt for the office and special occasions.", featured: true },
  { id: 3, name: "Slim Fit Denim Jeans", category: "Men", price: 1800, oldPrice: 2400, image: img("jeans"), images: gallery("jeans"), rating: 4.6, stock: 25, description: "Slim fit denim jeans, durable and stylish.", featured: true },
  { id: 4, name: "Casual Polo Shirt", category: "Men", price: 990, oldPrice: 1300, image: img("polo"), images: gallery("polo"), rating: 4.2, stock: 30, description: "Lightweight and comfortable polo shirt.", featured: false },
  { id: 5, name: "Winter Hoodie", category: "Men", price: 2200, oldPrice: 2800, image: img("hoodie"), images: gallery("hoodie"), rating: 4.7, stock: 12, description: "Warm and soft hoodie for the winter season.", featured: true },
  { id: 6, name: "Leather Jacket", category: "Men", price: 4500, oldPrice: 5500, image: img("jacket"), images: gallery("jacket"), rating: 4.8, stock: 8, description: "Premium quality leather jacket.", featured: false },

  { id: 7, name: "Floral Summer Dress", category: "Women", price: 1900, oldPrice: 2500, image: img("dress"), images: gallery("dress"), rating: 4.6, stock: 18, description: "Light floral print dress, perfect for summer.", featured: true },
  { id: 8, name: "Cotton Kurti", category: "Women", price: 1200, oldPrice: 1600, image: img("kurti"), images: gallery("kurti"), rating: 4.4, stock: 22, description: "Comfortable cotton kurti, suitable for daily wear and occasions.", featured: true },
  { id: 9, name: "Designer Saree", category: "Women", price: 3500, oldPrice: 4500, image: img("saree"), images: gallery("saree"), rating: 4.9, stock: 10, description: "Beautifully designed saree for festive occasions.", featured: true },
  { id: 10, name: "High Waist Palazzo", category: "Women", price: 950, oldPrice: 1250, image: img("palazzo"), images: gallery("palazzo"), rating: 4.1, stock: 28, description: "Loose and comfortable palazzo pants.", featured: false },
  { id: 11, name: "Elegant Evening Gown", category: "Women", price: 5200, oldPrice: 6500, image: img("gown"), images: gallery("gown"), rating: 4.7, stock: 6, description: "Beautiful gown for parties and special events.", featured: false },
  { id: 12, name: "Printed Tunic Top", category: "Women", price: 780, oldPrice: 1000, image: img("tunic"), images: gallery("tunic"), rating: 4.0, stock: 35, description: "Stylish tunic top with a printed design.", featured: false },

  { id: 13, name: "Kids Cartoon T-Shirt", category: "Kids", price: 550, oldPrice: 750, image: img("kidstee"), images: gallery("kidstee"), rating: 4.5, stock: 40, description: "Colorful cartoon print t-shirt for kids.", featured: false },
  { id: 14, name: "Kids Party Frock", category: "Kids", price: 1100, oldPrice: 1500, image: img("frock"), images: gallery("frock"), rating: 4.6, stock: 16, description: "Lovely party frock for girls.", featured: true },
  { id: 15, name: "Boys Denim Shorts", category: "Kids", price: 700, oldPrice: 900, image: img("shorts"), images: gallery("shorts"), rating: 4.2, stock: 24, description: "Comfortable denim shorts for boys.", featured: false },

  { id: 16, name: "Running Sneakers", category: "Footwear", price: 2800, oldPrice: 3600, image: img("sneakers"), images: gallery("sneakers"), rating: 4.7, stock: 14, description: "Lightweight and comfortable running sneakers.", featured: true },
  { id: 17, name: "Leather Formal Shoes", category: "Footwear", price: 3200, oldPrice: 4000, image: img("formalshoes"), images: gallery("formalshoes"), rating: 4.4, stock: 9, description: "Genuine leather formal shoes.", featured: false },
  { id: 18, name: "Women Block Heels", category: "Footwear", price: 2100, oldPrice: 2700, image: img("heels"), images: gallery("heels"), rating: 4.3, stock: 11, description: "Comfortable block heel sandals.", featured: false },
  { id: 19, name: "Casual Slip-On Loafers", category: "Footwear", price: 1700, oldPrice: 2200, image: img("loafers"), images: gallery("loafers"), rating: 4.1, stock: 20, description: "Casual loafers that are easy to slip on.", featured: false },

  { id: 20, name: "Leather Wallet", category: "Accessories", price: 650, oldPrice: 900, image: img("wallet"), images: gallery("wallet"), rating: 4.5, stock: 45, description: "Durable leather wallet.", featured: false },
  { id: 21, name: "Classic Wrist Watch", category: "Accessories", price: 3800, oldPrice: 4800, image: img("watch"), images: gallery("watch"), rating: 4.8, stock: 7, description: "Stylish and classic wrist watch.", featured: true },
  { id: 22, name: "Stylish Sunglasses", category: "Accessories", price: 1200, oldPrice: 1600, image: img("sunglasses"), images: gallery("sunglasses"), rating: 4.2, stock: 26, description: "Fashionable sunglasses with UV protection.", featured: false },
  { id: 23, name: "Women Handbag", category: "Accessories", price: 2400, oldPrice: 3100, image: img("handbag"), images: gallery("handbag"), rating: 4.6, stock: 13, description: "Spacious handbag with a beautiful design.", featured: true },
  { id: 24, name: "Woolen Winter Scarf", category: "Accessories", price: 480, oldPrice: 650, image: img("scarf"), images: gallery("scarf"), rating: 4.0, stock: 32, description: "Soft woolen scarf for winter.", featured: false },
];