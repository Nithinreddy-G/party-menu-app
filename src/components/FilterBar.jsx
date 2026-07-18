import "../styles/filterBar.css";

export default function FilterBar({
  searchText,
  setSearchText,
  onSearch,
  category,
  setCategory,
  diet,
  setDiet,
}) {
  const categories = ["all", "starter", "main", "sides", "desert"];

  return (
    <div className="filter-container">

      {/* Categories */}
      <div className="chip-section">
        <h4>CATEGORY</h4>

        <div className="chips">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "chip active" : "chip"}
              onClick={() => setCategory(item)}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Diet */}
      <div className="chip-section">
        <h4>DIET</h4>

        <div className="chips">
          <button
            className={diet === "all" ? "chip active" : "chip"}
            onClick={() => setDiet("all")}
          >
            All
          </button>

          <button
            className={diet === "veg" ? "chip active" : "chip"}
            onClick={() => setDiet("veg")}
          >
            🌿 Veg
          </button>

          <button
            className={diet === "nonveg" ? "chip active" : "chip"}
            onClick={() => setDiet("nonveg")}
          >
            🍗 Non-Veg
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Search food..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />

        <button onClick={onSearch}>
          Search
        </button>
      </div>

    </div>
  );
}