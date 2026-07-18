import { useContext } from "react";
import { Link, useParams } from "react-router-dom";
import menuData from "../data/menuData";
import { SavedRecipeContext } from "../context/SavedRecipeContext";
import "../styles/foodDetail.css";

export default function FoodDetail() {
  const { id } = useParams();

  const { savedRecipes, saveRecipe } =
    useContext(SavedRecipeContext);

  const food = menuData.find(
    (item) => item.id === Number(id)
  );

  if (!food) {
    return <h2>Food Item Not Found</h2>;
  }

  const isSaved = savedRecipes.some(
    (item) => item.id === food.id
  );

  return (
    <div className="detail-page">

      <div className="top-bar">

        <Link to="/" className="back-btn">
          ← Back to Menu
        </Link>

        <div className="top-buttons">

          <Link
            to="/saved-recipes"
            className="saved-btn"
          >
            Saved Recipes
          </Link>

          <button
            className={
              isSaved
                ? "saved-status-btn"
                : "save-btn"
            }
            onClick={() => {
              if (!isSaved) {
                saveRecipe(food);
              }
            }}
          >
            {isSaved ? "✓ Saved" : "Save Recipe"}
          </button>

        </div>

      </div>

      <div className="hero">

        <img
          src={food.image}
          alt={food.name}
          className="hero-image"
        />

        <div className="hero-info">

          <div className="badges">

            <span className="category-tag">
              {food.category.charAt(0).toUpperCase() +
                food.category.slice(1)}
            </span>

            <span
              className={
                food.isVeg
                  ? "veg-tag"
                  : "nonveg-tag"
              }
            >
              {food.isVeg
                ? "🌿 Veg"
                : "🍗 Non-Veg"}
            </span>

          </div>

          <h1>{food.name}</h1>

          <p className="servings">
            For {food.servings} people
          </p>

          <p className="description">
            {food.fullDescription || food.description}
          </p>

        </div>

      </div>

      <div className="ingredients-card">

        <h2>Ingredients</h2>

        {food.ingredients.map((item, index) => (
          <div
            className="ingredient-row"
            key={index}
          >
            <span>{item.name}</span>
            <span>{item.quantity}</span>
          </div>
        ))}

      </div>

    </div>
  );
}