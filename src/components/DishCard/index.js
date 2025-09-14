import { Link } from "react-router-dom";
import { useContext } from "react";
import { GiPowderBag } from "react-icons/gi";
import { FaRegDotCircle } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";
import Popup from "reactjs-popup";

import DishContext from "../../context/DishContext";

import "./index.css";
import DishCardImgButton from "./styledcomponents";

function DishCard(props) {
  const { ordersList, updateOrdersList } = useContext(DishContext);

  const { dish } = props;
  const { id, name, image, description, type, servings } = dish;

  const isAlreadyOrdered = ordersList.includes(id);

  const dishAddRemoveButton = (
    <DishCardImgButton
      type="button"
      className="dish-card-img-button"
      onClick={() => updateOrdersList(id)}
      $isAdded={isAlreadyOrdered}
    >
      {isAlreadyOrdered ? (
        <>
          Remove <strong>-</strong>
        </>
      ) : (
        <>
          Add <strong>+</strong>
        </>
      )}
    </DishCardImgButton>
  );

  return (
    <div className="dish-card">
      <div>
        <h6 className="fw-semibold">
          {name}
          &nbsp;
          <FaRegDotCircle color={type === "VEG" ? "#00961b" : "#eb0000"} />
        </h6>
        <div className="dish-card-description">
          {window.innerWidth >= 768
            ? description.slice(0, 120)
            : description.slice(0, 50)}
          ...
          {
            <Popup
              modal
              trigger={
                <button type="button" className="read-more-text">
                  Read More
                </button>
              }
            >
              {(close) => (
                <div className="popup-container">
                  <div className="popup-card">
                    <button
                      type="button"
                      className="popup-close-button"
                      onClick={close}
                    >
                      <IoMdClose />
                    </button>
                    <div className="read-more-popup-content">
                      <div>
                        <h6 className="popup-headings">
                          {name}
                          &nbsp;
                          <FaRegDotCircle
                            color={type === "VEG" ? "#00961b" : "#eb0000"}
                          />
                        </h6>
                        <i>Sufficient for {servings} person(s)</i>
                        <p className="popup-description">{description}</p>
                        <Link
                          to={`/dish/${id}/ingredients`}
                          className="dish-card-ingredients-icon-text"
                        >
                          <GiPowderBag /> Ingredients
                        </Link>
                      </div>
                      <div className="read-more-popup-img-container">
                        <img src={image} alt={name} className="popup-img" />
                        {dishAddRemoveButton}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </Popup>
          }
        </div>
        <Link
          to={`/dish/${id}/ingredients`}
          className="dish-card-ingredients-icon-text"
        >
          <GiPowderBag /> Ingredients
        </Link>
      </div>
      <div className="dish-card-img-container">
        <img src={image} alt={name} className="dish-card-img" />
        {dishAddRemoveButton}
      </div>
    </div>
  );
}

export default DishCard;
