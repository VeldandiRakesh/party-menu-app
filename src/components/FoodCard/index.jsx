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
      <img
  src={item.image}
  alt={item.name}
  className="food-image"
  onError={(e) => {
    e.target.src =
      "https://via.placeholder.com/400x300?text=Food+Image";
  }}
/>

      <div className="food-content">
        <h2 className="food-name">{item.name}</h2>

        <p className="food-category">{item.category}</p>

        <p className="food-price">₹{item.price}</p>

        <button
          className="view-button"
          onClick={handleViewDetails}
        >
          View Details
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