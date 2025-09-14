import React from "react";

const DishContext = React.createContext({
  dishList: [],
  userSearch: "",
  updateUserSearch: () => {},
  mealType: "",
  updateMealType: () => {},
  foodType: {},
  updateFoodType: () => {},
  ordersList: [],
  updateOrdersList: () => {},
});

export default DishContext;
