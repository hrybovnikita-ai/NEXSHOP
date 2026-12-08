import "./Categories.css";
import { LayoutGrid, Shirt, Footprints, Watch } from "lucide-react";

const categories = [
  { name: "All", icon: LayoutGrid },
  { name: "T-Shirts", icon: Shirt },
  { name: "Hoodies", icon: Shirt },
  { name: "Sweatshirts", icon: Shirt },
  { name: "Jackets", icon: Shirt },
  { name: "Pants", icon: Shirt },
  { name: "Jeans", icon: Shirt },
  { name: "Shoes", icon: Footprints },
  { name: "Accessories", icon: Watch },
];
export default function Categories({ active, onChange }) {
  return (
    <section className="categories" id="categories">
      <div className="categories-heading">
        <h2>Shop by Category</h2>
        <p>Discover your own style</p>
      </div>

      <div className="categories-list">
        {categories.map(({ name, icon: Icon }) => (
          <button
            key={name}
            className={`category-btn ${active === name ? "selected" : ""}`}
            onClick={() => onChange(name)}
          >
            <Icon size={20} />
            <span>{name}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
