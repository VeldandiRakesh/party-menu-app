import "./index.css";
import { NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [savedCount, setSavedCount] = useState(0);

  useEffect(() => {
    const storedUser = JSON.parse(
      localStorage.getItem("party_menu_user")
    );

    if (storedUser) {
      setUser(storedUser);
    }

    const savedRecipes =
      JSON.parse(
        localStorage.getItem("party_menu_saved_recipes")
      ) || [];

    setSavedCount(savedRecipes.length);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("party_menu_token");
    localStorage.removeItem("party_menu_user");

    navigate("/signin");
  };

  return (
    <nav className="navbar">
      <div>
        <h2 className="logo">🍽️ Party Menu</h2>

        {user && (
          <p className="welcome-text">
            Welcome, {user.name}
          </p>
        )}
      </div>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>

        <NavLink to="/saved-recipes">
          Saved Recipes ({savedCount})
        </NavLink>

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;