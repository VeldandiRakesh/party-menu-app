import { useParams, useNavigate } from "react-router-dom";
import menuData from "../../data/menuData";
import Navbar from "../../components/Navbar";
import "./index.css";
function FoodDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const food = menuData.find(
    (item) => item.id === Number(id)
  );

  const handleSaveRecipe = () => {
  const savedRecipes =
    JSON.parse(
      localStorage.getItem("party_menu_saved_recipes")
    ) || [];

  const alreadySaved = savedRecipes.find(
    (recipe) => recipe.id === food.id
  );

  if (alreadySaved) {
    alert("Recipe already saved");
    return;
  }

  savedRecipes.push(food);

  localStorage.setItem(
    "party_menu_saved_recipes",
    JSON.stringify(savedRecipes)
  );

  alert("Recipe saved successfully");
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
        <img
          src={food.image}
          alt={food.name}
          className="detail-image"
        />

        <h1 className="detail-title">
          {food.name}
        </h1>

        <div className="detail-info">
          <p>
            <strong>Category:</strong>{" "}
            {food.category}
          </p>

          <p>
            <strong>Price:</strong> ₹
            {food.price}
          </p>

          <p>
            <strong>Rating:</strong> ⭐{" "}
            {food.rating}
          </p>

          <p>
            <strong>Description:</strong>
          </p>

          <p>{food.description}</p>
        </div>

        <button
          className="save-button"
          onClick={handleSaveRecipe}
        >
          Save Recipe
        </button>
      </div>
    </div>
  </>
);
}

export default FoodDetail;