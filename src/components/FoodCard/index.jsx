import "./index.css";
import { useNavigate } from "react-router-dom";

function FoodCard({
  item,
  onRemove,
  showRemoveButton = false,
}) {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    navigate(`/menu/${item.id}`);
  };

  return (
    <div className="food-card">

      <div className="food-image-container">
        <img
          src={item.image}
          alt={item.name}
          className="food-image"
          onError={(e) => {
            e.target.src =
              "https://via.placeholder.com/400x300?text=Food+Image";
          }}
        />

        <span
          className={`food-badge ${
            item.isVeg ? "veg" : "nonveg"
          }`}
        >
          {item.isVeg ? "🥗 Veg" : "🍗 Non Veg"}
        </span>
      </div>

      <div className="food-content">

        <h2 className="food-name">
          {item.name}
        </h2>

        <p className="food-category">
          {item.category}
        </p>

        <h3 className="food-price">
          ₹{item.price}
        </h3>

        <button
          className="view-button"
          onClick={handleViewDetails}
        >
          View Details →
        </button>

        {showRemoveButton && (
          <button
            className="remove-button"
            onClick={() => onRemove(item.id)}
          >
            Remove
          </button>
        )}

      </div>
    </div>
  );
}

export default FoodCard;