import { Link } from "react-router-dom";
import "../styles/foodCard.css";

export default function FoodCard({ food }) {
  return (
    <Link 
    to={`/menu/${food.id}`}
    className="food-card-link"
    >
    <div className="food-card">

      <div className="food-image">
        <img src={food.image} alt={food.name} />

        <span className={food.isVeg ? "veg-tag" : "nonveg-tag"}>
          {food.isVeg ? "🟢 Veg" : "🔴 Non-Veg"}
        </span>
      </div>

      <div className="food-content">

        <span className="category">
          {food.category.charAt(0).toUpperCase() + food.category.slice(1)}
        </span>

        <h3>{food.name}</h3>

        <p className="description">
          {food.description}
        </p>

        <p className="servings">
          👥 {food.servings}
        </p>

      </div>

    </div>
</Link>
  );
}