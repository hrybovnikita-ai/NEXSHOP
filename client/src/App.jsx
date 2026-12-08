import "./App.css";
import { useState } from "react";
import { ShoppingBag, Search, Heart, ShoppingCart } from "lucide-react";

import Header from "./compoents/Header/Header";
import Products from "./compoents/Products/Products";
import Categories from "./compoents/Categories/Categories";
import Footer from "./compoents/Footer/Footer";

export default function App() {
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <div className="App">
      <nav className="navbar">
        <a href="/" className="logo">
          <ShoppingBag size={28} />
          <h1>
            NEX<span>SHOP</span>
          </h1>
        </a>

        <ul className="nav-links">
          <li>
            <a href="/" className="active">
              Home
            </a>
          </li>

          <li>
            <a href="#products">Shop</a>
          </li>

          <li>
            <a href="#categories">Categories</a>
          </li>

          <li>
            <a href="/about">About</a>
          </li>
        </ul>

        <div className="nav-actions">
          <button className="icon-btn" aria-label="Search">
            <Search size={22} />
          </button>

          <button className="icon-btn" aria-label="Favorites">
            <Heart size={22} />
          </button>

          <button className="icon-btn" aria-label="Cart">
            <ShoppingCart size={22} />
          </button>

          <button className="sign-in">Sign In</button>
        </div>
      </nav>

      <Header />

      <Categories active={activeCategory} onChange={setActiveCategory} />

      <div className="products-container">
        <Products category={activeCategory} />
      </div>

      <Footer onCategoryChange={setActiveCategory} />
    </div>
  );
}
