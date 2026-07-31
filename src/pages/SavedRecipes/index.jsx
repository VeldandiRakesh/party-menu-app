import "./index.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import FoodCard from "../../components/FoodCard";

function SavedRecipes() {
  const navigate = useNavigate();

  const [savedRecipes, setSavedRecipes] = useState([]);

  useEffect(() => {
    const recipes =
      JSON.parse(
        localStorage.getItem("party_menu_saved_recipes")
      ) || [];

    setSavedRecipes(recipes);
  }, []);

  const handleRemoveRecipe = id => {
    const updatedRecipes = savedRecipes.filter(
      recipe => recipe.id !== id
    );

    setSavedRecipes(updatedRecipes);

    localStorage.setItem(
      "party_menu_saved_recipes",
      JSON.stringify(updatedRecipes)
    );
    window.dispatchEvent(
  new Event("savedRecipesUpdated")
);
  };

  return (
    <>
      <Navbar />

      <div className="saved-container">

        <button
          className="back-btn"
          onClick={() => navigate("/")}
        >
          ← Back to Menu
        </button>

        <div className="saved-header">

          <h1 className="saved-heading">
            ❤️ Saved Recipes
          </h1>

          <p className="saved-subtitle">
            Your favourite dishes are stored here.
          </p>

        </div>

        {savedRecipes.length === 0 ? (
          <div className="empty-state">

            <div className="empty-icon">
              🍽️
            </div>

            <h2>No Saved Recipes</h2>

            <p>
              Save your favourite dishes and they
              will appear here.
            </p>

          </div>
        ) : (
          <>
            <p className="saved-count">
              {savedRecipes.length} Recipes Saved
            </p>

            <div className="saved-list">

              {savedRecipes.map(item => (
                <FoodCard
                  key={item.id}
                  item={item}
                  showRemoveButton={true}
                  onRemove={handleRemoveRecipe}
                />
              ))}

            </div>
          </>
        )}

      </div>
    </>
  );
}

export default SavedRecipes;