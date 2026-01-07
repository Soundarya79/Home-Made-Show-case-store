import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {BrowserRouter, Routes, Route } from "react-router-dom";
import { useAppContext } from "../AppContext";
import { FaShoppingCart, FaHeart, FaUser } from "react-icons/fa";
import "./HomePage.css";
import OrderForm from "./OrderForm";

// ----- CATEGORIES -----
const categories = [
  "All",
  "Snacks & Pickles",
  "Snacks & Sweets",
  "Home Crafts",
  "Personal Care",
];

// ----- PRODUCTS -----
const products = [
  // Snacks & Pickles
  ...[
    "Mango Pickle", "Lemon Pickle", "Mixed Veg Pickle", "Chutney Powder",
    "Murukku", "Banana Chips", "Masala Peanuts", "Roasted Gram",
    "Sev", "Masala Cashews", "Mixture", "Pickled Garlic",
    "Carrot Pickle", "Green Chilli Pickle", "Prawn Pickle", "Potato Chips",
    "Bhelpuri Pack", "Samosa Chips", "Papad", "Jackfruit Chips"
  ].map((name, i) => ({
    id: `sp-${i}`, name, category: "Snacks & Pickles", price: 80 + i * 5,
    location: "Tamil Nadu",
    image: `https://source.unsplash.com/400x300/?pickle,snacks,${i}`
  })),

  // Snacks & Sweets
  ...[
    "Gulab Jamun", "Mysore Pak", "Besan Laddu", "Kaju Katli",
    "Pista Barfi", "Jalebi", "Chocolate Truffles", "Butter Cookies",
    "Tea Biscuits", "Nut Fudge", "Payasam Mix", "Carrot Halwa",
    "Coconut Burfi", "Mukhwas", "Local Toffee", "Fruit Jam",
    "Muffin Mix", "Marshmallows", "Gummies", "Kheer Mix"
  ].map((name, i) => ({
    id: `ss-${i}`, name, category: "Snacks & Sweets", price: 120 + i * 5,
    location: "Tamil Nadu",
    image: `https://source.unsplash.com/400x300/?sweets,${i}`
  })),

  // Home Crafts
  ...[
    "Handmade Soap", "Scented Candle", "Macramé Hanging", "Embroidery Kit",
    "Crochet Yarn", "Decorative Planter", "Glass Terrarium", "Handmade Journal",
    "Beaded Jewelry Kit", "Painted Coasters", "Canvas Painting Kit", "Block Printing Fabric",
    "Mini Handloom", "Craft Tool Set", "Wood Burning Pen", "Origami Paper",
    "Pottery Kit", "String Lights", "Fiber Basket", "Cushion Cover"
  ].map((name, i) => ({
    id: `hc-${i}`, name, category: "Home Crafts", price: 150 + i * 10,
    location: "Tamil Nadu",
    image: `https://source.unsplash.com/400x300/?craft,${i}`
  })),

  // Personal Care
  ...[
    "Turmeric Soap", "Body Butter", "Organic Lip Balm", "Clay Face Mask",
    "Coconut Hair Oil", "Shampoo Bar", "Natural Deodorant", "Hand Cream",
    "Sugar Body Scrub", "Face Cleanser", "Rose Toner", "Night Serum",
    "Beard Oil", "Foot Balm", "Mineral Sunscreen", "Bath Salts",
    "Essential Oil Blend", "Nail Care Kit", "Herbal Tooth Powder", "Reusable Pads"
  ].map((name, i) => ({
    id: `pc-${i}`, name, category: "Personal Care", price: 100 + i * 8,
    location: "Tamil Nadu",
    image: `https://source.unsplash.com/400x300/?care,${i}`
  })),
];

// ----- COMPONENT -----
export default function HomePage() {
  const { user, addToCart, addToWishlist, wishlist } = useAppContext();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Prevent background scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = selectedProduct ? "hidden" : "auto";
  }, [selectedProduct]);

  const filteredProducts = products.filter((p) => {
    const matchesCategory =
      selectedCategory === "All" || p.category === selectedCategory;
    const matchesSearch = p.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const isInWishlist = (productId) =>
    wishlist.some((item) => item.id === productId);

  return (
    <div className="homepage">
      {/* Header */}
      <header className="header">
        <div className="header-container">
          <div className="logo">Homemade Store</div>
          <div className="search-box">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button>Search</button>
          </div>
          <div className="header-buttons">
            {!user ? (
              <>
                <Link to="/login" className="secondary-btn">
                  Login
                </Link>
                <Link to="/signup" className="primary-btn">
                  Sign Up
                </Link>
              </>
            ) : (
              <>
                <Link to="/cart" className="secondary-btn">
                  <FaShoppingCart /> Cart
                </Link>
                <Link to="/wishlist" className="secondary-btn">
                  <FaHeart /> Wishlist
                </Link>
                <Link to="/account" className="primary-btn">
                  <FaUser /> My Account
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <img
          src="https://source.unsplash.com/1200x300/?homemade,organic"
          alt="Hero"
        />
        <div className="hero-text">
          <h1>Authentic Homemade Products</h1>
          <p>Discover snacks, sweets, crafts & personal care from Tamil Nadu.</p>
          <div className="hero-buttons">
            <button className="primary-btn">Shop Now</button>
            <button className="secondary-btn">Learn More</button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <div className="categories">
        {categories.map((c) => (
          <button
            key={c}
            className={`category-btn ${
              selectedCategory === c ? "active" : ""
            }`}
            onClick={() => setSelectedCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="product-grid">
        {filteredProducts.length === 0 && (
          <p style={{ textAlign: "center", gridColumn: "1/-1" }}>
            No products found.
          </p>
        )}
        {filteredProducts.map((p) => (
          <div className="product-card" key={p.id}>
            <div
              className="wishlist-top-icon"
              onClick={() => {
                if (!user) alert("Please login to add to wishlist.");
                else if (isInWishlist(p.id))
                  alert(`${p.name} is already in your wishlist`);
                else {
                  addToWishlist(p);
                  alert(`${p.name} added to wishlist`);
                }
              }}
            >
              <FaHeart color={isInWishlist(p.id) ? "red" : "grey"} size={24} />
            </div>

            <img src={p.image} alt={p.name} />
            <h3>{p.name}</h3>
            <p className="location">{p.category}</p>

            <div className="price-cart">
              <span>₹{p.price}</span>
              <div className="product-actions">
                <button
                  className="primary-btn"
                  onClick={() => {
                    if (!user)
                      alert("Please login to add products to cart.");
                    else addToCart(p);
                  }}
                >
                  Add to Cart
                </button>

                <button
                  className="buy-now-btn"
                  onClick={() => {
                    if (!user) alert("Please login to buy products.");
                    else setSelectedProduct(p);
                  }}
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Order Form Modal */}
      {selectedProduct && (
        <div className="order-form-overlay">
          <div className="order-form-modal">
            <button
              className="close-btn"
              onClick={() => setSelectedProduct(null)}
            >
              ✖
            </button>
            <OrderForm
              product={selectedProduct}
              onClose={() => setSelectedProduct(null)}
            />
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="footer">
        © {new Date().getFullYear()} Homemade Store. Made with ❤️ in Tamil Nadu
      </footer>
    </div>
  );
}
