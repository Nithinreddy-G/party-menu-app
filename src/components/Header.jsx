import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { SavedRecipeContext } from "../context/SavedRecipeContext";
import "../styles/header.css";

export default function Header() {
  const { logout } = useContext(AuthContext);
  const { savedRecipes } = useContext(SavedRecipeContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    localStorage.removeItem("party_menu_token");
    localStorage.removeItem("party_menu_user");
    navigate("/signin");
  };

  return (
    <header className="header">

      <div className="logo">
        <h1>Party Menu</h1>
        <p>Welcome, Admin User</p>
      </div>

      <div className="header-right">

        <Link to="/saved-recipes" className="saved-link">
          Saved Recipes ({savedRecipes.length})
        </Link>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>

      </div>

    </header>
  );
}