import menuData from "./menuData";

export const getMenuItemById = (id) =>
  menuData.find((item) => item.id === Number(id));

export const filterMenuItems = ({
  category = "all",
  diet = "all",
  name = "",
}) => {
  return menuData.filter((item) => {
    const categoryMatch =
      category === "all" || item.category === category;

    const dietMatch =
      diet === "all" ||
      (diet === "veg" && item.isVeg) ||
      (diet === "nonveg" && !item.isVeg);

    const searchMatch =
      item.name.toLowerCase().includes(name.toLowerCase());

    return categoryMatch && dietMatch && searchMatch;
  });
};