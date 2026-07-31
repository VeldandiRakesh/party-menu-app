import { useNavigate } from "react-router-dom";
import "./index.css";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="notfound-container">
      <div className="notfound-card">

        <div className="notfound-emoji">
          🍽️
        </div>

        <h1 className="notfound-code">
          404
        </h1>

        <h2 className="notfound-title">
          Oops! Page Not Found
        </h2>

        <p className="notfound-text">
          The page you're looking for doesn't exist
          or has been moved.
        </p>

        <button
          className="home-button"
          onClick={() => navigate("/")}
        >
          ← Back to Menu
        </button>

      </div>
    </div>
  );
}

export default NotFound;