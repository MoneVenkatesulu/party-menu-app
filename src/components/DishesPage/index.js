import { Link } from "react-router-dom";
import { useContext } from "react";

import Popup from "reactjs-popup";
import { MdArrowBackIos, MdArrowForwardIos } from "react-icons/md";

import DishContext from "../../context/DishContext";
import DishFilters from "../../components/DishFilters";
import DishCard from "../../components/DishCard";
import menuItems from "../../data/menuItems";

import "./index.css";

function DishesPage() {
  const { dishList, ordersList } = useContext(DishContext);

  const noDishesView = () => {
    return (
      <div className="no-content-view">
        <img
          src="https://res.cloudinary.com/dmlk7cxkm/image/upload/v1757832618/Screenshot_2025-09-14_121858_vbc4rm.png"
          alt="no dishes"
          className="no-content-img"
        />
        <div>
          <h3>No Dishes available</h3>
          <p>Please change your filters.</p>
        </div>
      </div>
    );
  };

  const selectedDishes = () => {
    const selectedDishList = menuItems.filter((eachDish) =>
      ordersList.includes(eachDish.id)
    );
    return (
      <Popup
        modal
        trigger={
          <button className="selected-dishes-count-button">
            <i>Total Dish Selected &nbsp; {ordersList.length}</i>
            <MdArrowForwardIos />
          </button>
        }
      >
        {(close) => (
          <div className="popup-container">
            <div className="popup-card">
              <header className="page-section-name">
                <button className="selected-dishes-close-button">
                  <MdArrowBackIos onClick={close} />
                </button>
                <h6 className="fw-bold m-0">Selected Dishes</h6>
              </header>
              <ul className="dishes-list">
                {selectedDishList.length > 0 ? (
                  selectedDishList.map((eachDish) => (
                    <DishCard key={eachDish.id} dish={eachDish} />
                  ))
                ) : (
                  <li>{noDishesView()}</li>
                )}
              </ul>
            </div>
          </div>
        )}
      </Popup>
    );
  };

  return (
    <div className="dishes-page-container">
      <header className="page-section-name d-none d-sm-flex">
        <Link to="/" className="text-dark">
          <MdArrowBackIos />
        </Link>
        <h6 className="fw-bold m-0">Menu Items</h6>
      </header>
      <DishFilters />
      <ul className="dishes-list">
        {dishList.length > 0 ? (
          dishList.map((eachDish) => (
            <DishCard key={eachDish.id} dish={eachDish} />
          ))
        ) : (
          <li>{noDishesView()}</li>
        )}
      </ul>
      <footer className="dishes-page-footer">
        {selectedDishes()}
        <button type="button" className="dishes-page-footer-continue-button">
          Continue
        </button>
      </footer>
    </div>
  );
}

export default DishesPage;
