import "./Product.css";
import { useState } from "react";
import { Heart, ShoppingCart, Star, PackageOpen } from "lucide-react";
import blackTshirtImage from "../../assets/products/black-tshirt.png";
import blueJeansImage from "../../assets/products/blue-jeans.png";
import urbanHoodieImage from "../../assets/products/urban-hoodie.png";
import urbanSneakersImage from "../../assets/products/urban-sneakers.png";

const products = [
  {
    id: 1,
    name: "Oversized T-Shirt",
    category: "T-Shirts",
    price: 29.99,
    oldPrice: 39.99,
    rating: 4.8,
    badge: "SALE",
    image: blackTshirtImage,
  },
  {
    id: 2,
    name: "Urban Hoodie",
    category: "Hoodies",
    price: 59.99,
    rating: 4.9,
    badge: "NEW",
    image: urbanHoodieImage,
  },
  {
    id: 3,
    name: "Streetwear Jacket",
    category: "Jackets",
    price: 89.99,
    oldPrice: 119.99,
    rating: 4.7,
    badge: "SALE",
    image:
      "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=600&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Urban Pants",
    category: "Pants",
    price: 49.99,
    rating: 4.8,
    image: blueJeansImage,
  },
  {
    id: 5,
    name: "Urban Sneakers",
    category: "Shoes",
    price: 79.99,
    oldPrice: 99.99,
    rating: 4.9,
    badge: "SALE",
    image: urbanSneakersImage,
  },
  {
    id: 6,
    name: "Classic Cap",
    category: "Accessories",
    price: 19.99,
    rating: 4.6,
    badge: "NEW",
    image:
      "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&auto=format&fit=crop",
  },

  {
    id: 7,
    name: "Classic Blue Jeans",
    category: "Jeans",
    price: 49.99,
    oldPrice: 69.99,
    rating: 4.8,
    badge: "SALE",
    image: "/images/classic-blue-jeans.jpg",
  },
  {
    id: 8,
    name: "Black Slim Jeans",
    category: "Jeans",
    price: 59.99,
    rating: 4.9,
    badge: "NEW",
    image: "/images/black-slim-jeans.jpg",
  },
  {
    id: 9,
    name: "Baggy Streetwear Jeans",
    category: "Jeans",
    price: 69.99,
    rating: 4.7,
    image: "/images/baggy-streetwear-jeans.jpg",
  },
  {
    id: 10,
    name: "White Sneakers",
    category: "Shoes",
    price: 89.99,
    oldPrice: 119.99,
    rating: 4.9,
    badge: "SALE",
    image: "/images/white-sneakers.jpg",
  },
  {
    id: 11,
    name: "Black Running Sneakers",
    category: "Shoes",
    price: 99.99,
    rating: 4.8,
    badge: "NEW",
    image: "/images/black-running-sneakers.jpg",
  },
  {
    id: 12,
    name: "Retro Sneakers",
    category: "Shoes",
    price: 79.99,
    rating: 4.7,
    image: "/images/retro-sneakers.jpg",
  },
  {
    id: 13,
    name: "Black Oversized Hoodie",
    category: "Hoodies",
    price: 64.99,
    oldPrice: 84.99,
    rating: 4.9,
    badge: "SALE",
    image: "/images/black-oversized-hoodie.jpg",
  },
  {
    id: 14,
    name: "Classic Sweatshirt",
    category: "Sweatshirts",
    price: 44.99,
    rating: 4.8,
    badge: "NEW",
    image: "/images/classic-sweatshirt.jpg",
  },
  {
    id: 15,
    name: "Zip-Up Hoodie",
    category: "Hoodies",
    price: 69.99,
    rating: 4.9,
    image: "/images/zip-up-hoodie.jpg",
  },
];

export default function Products({ category = "All" }) {
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState({});

  // Filter products by category
  const filteredProducts =
    category === "All"
      ? products
      : products.filter((product) => product.category === category);

  // Add or remove favorites
  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  // Add product to cart
  const addToCart = (id) => {
    setCart((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  return (
    <section className="products" id="products">
      <div className="products-heading">
        <div>
          <h2>{category === "All" ? "Featured Products" : category}</h2>

          <p>Discover our latest clothing collection.</p>
        </div>

        <span className="products-count">
          {filteredProducts.length}{" "}
          {filteredProducts.length === 1 ? "Product" : "Products"}
        </span>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="empty-products">
          <PackageOpen size={48} />
          <h3>No products found</h3>
          <p>Try selecting another category.</p>
        </div>
      ) : (
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                <img src={product.image} alt={product.name} loading="lazy" />

                {product.badge && (
                  <span
                    className={`product-badge ${product.badge.toLowerCase()}`}
                  >
                    {product.badge}
                  </span>
                )}

                <button
                  className={`favorite-btn ${
                    favorites.includes(product.id) ? "selected" : ""
                  }`}
                  onClick={() => toggleFavorite(product.id)}
                  aria-label={`Favorite ${product.name}`}
                  aria-pressed={favorites.includes(product.id)}
                >
                  <Heart
                    size={20}
                    fill={
                      favorites.includes(product.id) ? "currentColor" : "none"
                    }
                  />
                </button>
              </div>

              <div className="product-info">
                <div className="product-meta">
                  <span>{product.category}</span>

                  <span className="product-rating">
                    <Star size={15} fill="currentColor" />
                    {product.rating}
                  </span>
                </div>

                <h3>{product.name}</h3>

                <div className="product-prices">
                  <span className="product-price">
                    ${product.price.toFixed(2)}
                  </span>

                  {product.oldPrice && (
                    <span className="old-price">
                      ${product.oldPrice.toFixed(2)}
                    </span>
                  )}
                </div>

                <button
                  className="add-cart-btn"
                  onClick={() => addToCart(product.id)}
                >
                  <ShoppingCart size={18} />

                  {cart[product.id]
                    ? `In Cart (${cart[product.id]})`
                    : "Add to Cart"}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
