import "./index.css";
import { useEffect, useState } from "react";
import FoodCard from "../../components/FoodCard";
import Navbar from "../../components/Navbar";

function SavedRecipes() {
  const [savedRecipes, setSavedRecipes] = useState([]);

  useEffect(() => {
    const recipes =
      JSON.parse(
        localStorage.getItem("party_menu_saved_recipes")
      ) || [];

    setSavedRecipes(recipes);
  }, []);

  const handleRemoveRecipe = (id) => {
    const updatedRecipes = savedRecipes.filter(
      (recipe) => recipe.id !== id
    );

    setSavedRecipes(updatedRecipes);

    localStorage.setItem(
      "party_menu_saved_recipes",
      JSON.stringify(updatedRecipes)
    );

    alert("Recipe removed successfully");
  };

  return (
  <>
    <Navbar />

    <div className="saved-container">
      <h1 className="saved-heading">
        Saved Recipes
      </h1>

      {savedRecipes.length === 0 ? (
        <div className="empty-state">
  <h2>No Saved Recipes</h2>
  <p>Save your favorite dishes to see them here.</p>
</div>
      ) : (
        <div className="saved-list">
          {savedRecipes.map((item) => (
            <FoodCard
              key={item.id}
              item={item}
              showRemoveButton={true}
              onRemove={handleRemoveRecipe}
            />
          ))}
        </div>
      )}
    </div>
  </>
);
}

export default SavedRecipes;