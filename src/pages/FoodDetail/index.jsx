import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import menuData from "../../data/menuData";
import Navbar from "../../components/Navbar";
import "./index.css";

function FoodDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const food = menuData.find(
    item => item.id === Number(id)
  );

  if (!food) {
    return (
      <>
        <Navbar />
        <div className="food-detail-container">
          <button
            className="back-button"
            onClick={() => navigate("/")}
          >
            ← Back
          </button>

          <h1 style={{ color: "white", textAlign: "center" }}>
            Food Not Found
          </h1>
        </div>
      </>
    );
  }

  const savedRecipes =
    JSON.parse(
      localStorage.getItem("party_menu_saved_recipes")
    ) || [];

  const alreadySaved = savedRecipes.some(
    recipe => recipe.id === food.id
  );

  const [saved, setSaved] = useState(alreadySaved);

  const handleSaveRecipe = () => {
    if (saved) return;

    const updatedRecipes = [...savedRecipes, food];

    localStorage.setItem(
      "party_menu_saved_recipes",
      JSON.stringify(updatedRecipes)
    );
    window.dispatchEvent(
  new Event("savedRecipesUpdated")
);

    setSaved(true);
  };

  return (
    <>
      <Navbar />

      <div className="food-detail-container">

        <button
          className="back-button"
          onClick={() => navigate("/")}
        >
          ← Back
        </button>

        <div className="detail-card">

          <div className="detail-image-section">
            <img
              src={food.image}
              alt={food.name}
              className="detail-image"
            />
          </div>

          <div className="detail-content">

            <h1 className="detail-title">
              {food.name}
            </h1>

            <p className="detail-category">
              {food.category}
            </p>

            <div className="detail-tags">

              <div className="tag">
                ⭐ {food.rating}
              </div>

              <div className="tag price-tag">
                ₹ {food.price}
              </div>

            </div>

            <div className="description-box">

              <h3>Description</h3>

              <p>{food.description}</p>

            </div>

            {saved ? (
              <div className="saved-actions">

                <button
                  className="saved-button"
                  disabled
                >
                  ✓ Saved
                </button>

                <button
                  className="view-button"
                  onClick={() => navigate("/saved-recipes")}
                >
                  View Saved Recipes →
                </button>

              </div>
            ) : (
              <button
                className="save-button"
                onClick={handleSaveRecipe}
              >
                ❤️ Save Recipe
              </button>
            )}

          </div>

        </div>

      </div>
    </>
  );
}

export default FoodDetail;