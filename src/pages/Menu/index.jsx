import "./index.css";
import { useState } from "react";
import Navbar from "../../components/Navbar";
import FoodCard from "../../components/FoodCard";
import menuData from "../../data/menuData";

function Menu() {
  const [category, setCategory] = useState("all");
  const [diet, setDiet] = useState("all");
  const [search, setSearch] = useState("");

  const filteredItems = menuData.filter((item) => {
    const categoryMatch =
      category === "all" || item.category === category;

    const dietMatch =
      diet === "all" ||
      (diet === "veg" && item.isVeg) ||
      (diet === "nonveg" && !item.isVeg);

    const searchMatch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return categoryMatch && dietMatch && searchMatch;
  });

  return (
    <>
      <Navbar />

      <div className="menu-container">

        <div className="menu-header">
          <h1 className="menu-heading">
            🍽️ Party Menu
          </h1>

          <p className="menu-subtitle">
            Choose your favourite dishes for the perfect party.
          </p>
        </div>

        <div className="filters">

          <div className="chips">

            <button
              className={category === "all" ? "active" : ""}
              onClick={() => setCategory("all")}
            >
              All
            </button>

            <button
              className={category === "starter" ? "active" : ""}
              onClick={() => setCategory("starter")}
            >
              Starter
            </button>

            <button
              className={category === "main" ? "active" : ""}
              onClick={() => setCategory("main")}
            >
              Main Course
            </button>

            <button
              className={category === "sides" ? "active" : ""}
              onClick={() => setCategory("sides")}
            >
              Sides
            </button>

            <button
              className={category === "dessert" ? "active" : ""}
              onClick={() => setCategory("dessert")}
            >
              Dessert
            </button>

          </div>

          <div className="chips">

            <button
              className={diet === "all" ? "active" : ""}
              onClick={() => setDiet("all")}
            >
              All
            </button>

            <button
              className={diet === "veg" ? "active" : ""}
              onClick={() => setDiet("veg")}
            >
              🥗 Veg
            </button>

            <button
              className={diet === "nonveg" ? "active" : ""}
              onClick={() => setDiet("nonveg")}
            >
              🍗 Non-Veg
            </button>

          </div>

          <input
            type="text"
            placeholder="🔍 Search your favourite food..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

        <div className="items-count">
          🍴 {filteredItems.length} Dishes Available
        </div>

        {filteredItems.length === 0 ? (
          <div className="empty-state">
            <h2>😔 No Dishes Found</h2>
            <p>Try another search or change filters.</p>
          </div>
        ) : (
          <div className="food-list">
            {filteredItems.map((item) => (
              <FoodCard
                key={item.id}
                item={item}
              />
            ))}
          </div>
        )}

      </div>
    </>
  );
}

export default Menu;