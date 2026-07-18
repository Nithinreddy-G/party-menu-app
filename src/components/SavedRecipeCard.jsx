import { useContext } from "react";
import { SavedRecipeContext } from "../context/SavedRecipeContext";
import "../styles/savedRecipeCard.css";

export default function SavedRecipeCard({ recipe }) {
  const { removeRecipe } = useContext(SavedRecipeContext);

  return (
    <div className="saved-card">

      <div className="saved-image">
        <img src={recipe.image} alt={recipe.name} />

        <span className={recipe.isVeg ? "veg-tag" : "nonveg-tag"}>
          {recipe.isVeg ? "VEG" : "NON-VEG"}
        </span>
      </div>

      <div className="saved-content">

        <p className="saved-category">
          {recipe.category.toUpperCase()}
        </p>

        <h3>{recipe.name}</h3>

        <p className="saved-description">
          {recipe.description}
        </p>

        <p className="saved-servings">
          {recipe.servings}
        </p>

        <button
          className="remove-btn"
          onClick={() => removeRecipe(recipe.id)}
        >
          Remove
        </button>

      </div>

    </div>
  );
}