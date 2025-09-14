import { Routes, Route, Navigate } from "react-router-dom";
import { Suspense, lazy } from "react";
import { useState, useEffect, useMemo } from "react";

import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import Loader from "./components/Loader";
import menuItems from "./data/menuItems";
import DishContext from "./context/DishContext";

const WelcomePage = lazy(() => import("./components/WelcomePage"));
const DishesPage = lazy(() => import("./components/DishesPage"));
const IngredientsPage = lazy(() => import("./components/IngredientsPage"));
const NotFound = lazy(() => import("./components/NotFound"));

function App() {
  const [userSearch, setUserSearch] = useState("");
  const [mealType, setMealType] = useState("");
  const [foodType, setFoodType] = useState({ showVeg: true, showNonVeg: true });
  const [ordersList, setOrdersList] = useState([]);

  useEffect(() => {
    document.title = "Delicious Foods | order dishes from menu";
  }, []);

  const dishList = useMemo(
    () =>
      menuItems.filter(
        (eachDish) =>
          eachDish.name.toLowerCase().includes(userSearch.toLowerCase()) &&
          (eachDish.mealType === mealType || mealType === "") &&
          ((eachDish.type === "VEG" && foodType.showVeg) ||
            (eachDish.type === "NON-VEG" && foodType.showNonVeg))
      ),
    [userSearch, mealType, foodType]
  );

  const updateUserSearch = (dishName) => {
    setUserSearch(dishName);
  };

  const updateMealType = (meal) => {
    setMealType((prevMeal) => (prevMeal === meal ? "" : meal));
  };

  const updateFoodType = (type) => {
    setFoodType((prevState) => ({
      ...prevState,
      [type]: !prevState[type],
    }));
  };

  const updateOrdersList = (id) => {
    setOrdersList((prevOrders) =>
      prevOrders.includes(id)
        ? prevOrders.filter((num) => num !== id)
        : [...prevOrders, id]
    );
  };

  return (
    <div className="app-container">
      <Suspense fallback={<Loader />}>
        <DishContext.Provider
          value={{
            dishList,
            userSearch,
            updateUserSearch,
            mealType,
            updateMealType,
            foodType,
            updateFoodType,
            ordersList,
            updateOrdersList,
          }}
        >
          <Routes>
            <Route path="/" element={<WelcomePage />} />
            <Route path="/dishes" element={<DishesPage />} />
            <Route path="/dish/:id/ingredients" element={<IngredientsPage />} />
            <Route path="/not-found" element={<NotFound />} />
            <Route path="*" element={<Navigate to="/not-found" />} />
          </Routes>
        </DishContext.Provider>
      </Suspense>
    </div>
  );
}

export default App;
