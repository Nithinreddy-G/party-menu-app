import { createContext, useEffect, useState } from "react";

export const SavedRecipeContext = createContext();

export default function SavedRecipeProvider({ children }) {
  const [savedRecipes, setSavedRecipes] = useState(() => {
    const data = localStorage.getItem("party_menu_saved_recipes");
    return data ? JSON.parse(data) : [];
  });

  useEffect(() => {
    localStorage.setItem(
        "party_menu_saved_recipes",
        JSON.stringify(savedRecipes)
    );
  }, [savedRecipes]);

  const saveRecipe = (recipe) => {
    setSavedRecipes((prev) => {
      if (prev.find((item) => item.id === recipe.id)) return prev;
      return [...prev, recipe];
    });
  };

  const removeRecipe = (id) => {
    setSavedRecipes((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  return (
    <SavedRecipeContext.Provider
      value={{
        savedRecipes,
        saveRecipe,
        removeRecipe,
      }}
    >
      {children}
    </SavedRecipeContext.Provider>
  );
}