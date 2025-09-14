import { Link } from "react-router-dom";
import { useState, useContext, useMemo } from "react";

import { IoIosSearch } from "react-icons/io";
import { BsToggle2On, BsToggle2Off } from "react-icons/bs";
import { MdArrowBackIos } from "react-icons/md";

import DishContext from "../../context/DishContext";
import menuItems from "../../data/menuItems";
import "./index.css";
import MealTypeButton from "./styledcomponents";

function DishFilters() {
  const [userInput, setUserInput] = useState("");

  const {
    updateUserSearch,
    mealType,
    updateMealType,
    foodType,
    updateFoodType,
    ordersList,
  } = useContext(DishContext);

  const count = useMemo(
    () =>
      ordersList.reduce(
        (acc, dishId) => {
          const dishObj = menuItems.find((eachDish) => eachDish.id === dishId);

          switch (dishObj.mealType) {
            case "STARTER":
              acc.starters++;
              break;
            case "MAIN COURSE":
              acc.mainCourse++;
              break;
            case "DESSERT":
              acc.dessert++;
              break;
            case "SIDES":
              acc.sides++;
              break;
            default:
              break;
          }
          return acc;
        },
        {
          starters: 0,
          mainCourse: 0,
          dessert: 0,
          sides: 0,
        }
      ),
    [ordersList]
  );

  return (
    <div>
      <div className="searchbar-container">
        <Link to="/" className="d-sm-none text-black">
          <MdArrowBackIos />
        </Link>
        <input
          type="search"
          className="searchbar"
          placeholder="search dish for your party..."
          value={userInput}
          onChange={(event) => setUserInput(event.target.value)}
          onKeyDown={(event) =>
            event.key === "Enter" && updateUserSearch(userInput)
          }
        />
        <button
          type="button"
          className="search-icon"
          onClick={() => updateUserSearch(userInput)}
        >
          <IoIosSearch />
        </button>
      </div>
      <div className="filters-meal-types-toggle-container">
        <ul className="filters-meal-types">
          <li>
            <MealTypeButton
              $isSelected={mealType === "STARTER"}
              onClick={() => updateMealType("STARTER")}
            >
              Starter <small>{count.starters}</small>
            </MealTypeButton>
          </li>
          <li>
            <MealTypeButton
              $isSelected={mealType === "MAIN COURSE"}
              onClick={() => updateMealType("MAIN COURSE")}
            >
              Main Course <small>{count.mainCourse}</small>
            </MealTypeButton>
          </li>
          <li>
            <MealTypeButton
              $isSelected={mealType === "DESSERT"}
              onClick={() => updateMealType("DESSERT")}
            >
              Dessert <small>{count.dessert}</small>
            </MealTypeButton>
          </li>
          <li>
            <MealTypeButton
              $isSelected={mealType === "SIDES"}
              onClick={() => updateMealType("SIDES")}
            >
              Sides <small>{count.sides}</small>
            </MealTypeButton>
          </li>
        </ul>
        <div>
          <span className="veg-non-veg-text">
            VEG
            <button
              type="button"
              className="veg-non-veg-toggles"
              onClick={() => updateFoodType("showVeg")}
            >
              {foodType.showVeg ? (
                <BsToggle2On color="#008000" />
              ) : (
                <BsToggle2Off color="#808080" />
              )}
            </button>
          </span>
          <span className="veg-non-veg-text">
            NON-VEG
            <button
              type="button"
              className="veg-non-veg-toggles"
              onClick={() => updateFoodType("showNonVeg")}
            >
              {foodType.showNonVeg ? (
                <BsToggle2On color="#ff0000" />
              ) : (
                <BsToggle2Off color="#808080" />
              )}
            </button>
          </span>
        </div>
      </div>
    </div>
  );
}

export default DishFilters;
