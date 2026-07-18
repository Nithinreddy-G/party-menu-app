import { useContext } from "react";
import { Link } from "react-router-dom";
import { SavedRecipeContext } from "../context/SavedRecipeContext";
import SavedRecipeCard from "../components/SavedRecipeCard";
import "../styles/savedRecipes.css";

export default function SavedRecipes() {
  const { savedRecipes } = useContext(SavedRecipeContext);

  return (
    <div className="saved-page">

      <div className="saved-header">

        <div>
          <h1>Saved Recipes</h1>
          <p>{savedRecipes.length} recipes saved</p>
        </div>

        <Link to="/" className="back-btn">
          Back to Menu
        </Link>

      </div>

      {savedRecipes.length === 0 ? (
        <div className="empty-page">
          <h3>No saved recipes yet.</h3>

          <Link to="/" className="browse-btn">
            Browse the menu
          </Link>
        </div>
      ) : (
        <div className="saved-grid">
          {savedRecipes.map((recipe) => (
            <SavedRecipeCard
              key={recipe.id}
              recipe={recipe}
            />
          ))}
        </div>
      )}

    </div>
  );
}