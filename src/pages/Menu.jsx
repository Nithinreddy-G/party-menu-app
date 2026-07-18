import { useState } from "react";
import Header from "../components/Header";
import FilterBar from "../components/FilterBar";
import FoodCard from "../components/FoodCard";
import menuData from "../data/menuData";
import "../styles/menu.css";

export default function Menu() {
  const [searchText, setSearchText] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [diet, setDiet] = useState("all");

  const filteredMenu = menuData.filter((item) => {
    const categoryMatch =
      category === "all" || item.category === category;

    const dietMatch =
      diet === "all" ||
      (diet === "veg" && item.isVeg) ||
      (diet === "nonveg" && !item.isVeg);

    const searchMatch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return categoryMatch && dietMatch && searchMatch;
  });

  return (
    <div className="menu-page">

      <Header />

      <div className="menu-content">

        <FilterBar
          searchText={searchText}
          setSearchText={setSearchText}
          onSearch={() => setSearch(searchText)}
          category={category}
          setCategory={setCategory}
          diet={diet}
          setDiet={setDiet}
        />

        <div className="menu-info">
          <h2>Explore Our Party Menu</h2>
          <p>{filteredMenu.length} items available</p>
        </div>

        {filteredMenu.length === 0 ? (
          <div className="empty-state">
            <h2>No dishes found</h2>
            <p>Try changing the search or filters.</p>
          </div>
        ) : (
          <div className="menu-grid">
            {filteredMenu.map((food) => (
              <FoodCard key={food.id} food={food} />
            ))}
          </div>
        )}

      </div>

    </div>
  );
}