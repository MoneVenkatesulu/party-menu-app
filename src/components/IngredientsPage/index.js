import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

import { MdArrowBackIos } from "react-icons/md";
import { FaRegDotCircle } from "react-icons/fa";

import menuItems from "../../data/menuItems";

import "./index.css";

function IngredientsPage() {
  const { id } = useParams();
  const dish = menuItems.find((item) => item.id === Number(id));
  const { name, image, description, type, ingredients } = dish;

  return (
    <div>
      <header className="page-section-name">
        <Link to="/dishes" className="text-dark">
          <MdArrowBackIos />
        </Link>
        <h6 className="fw-bold m-0">Dish Ingredients</h6>
      </header>
      <div>
        <div className="ingredients-content-img">
          <div>
            <h6 className="ingredients-headings">
              {name}
              &nbsp;
              <FaRegDotCircle color={type === "VEG" ? "#00961b" : "#eb0000"} />
            </h6>
            <p className="ingredients-description">
              {window.innerWidth >= 768
                ? description.slice(0, 135)
                : description.slice(0, 80)}
              ...
            </p>
          </div>
          <img src={image} alt={name} className="ingredients-img" />
        </div>
        <h6 className="ingredients-headings">Ingredients</h6>
        <hr />
        <ul className="ingredients-list">
          {ingredients.map((item) => (
            <li key={item.name} className="ingredients-list-item">
              <span>{item.name}</span>
              <span>{item.quantity}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
export default IngredientsPage;
