import { Link } from "react-router-dom";

import { FaArrowRightLong } from "react-icons/fa6";

import "./index.css";

function WelcomePage() {
  return (
    <main className="welcome-page">
      <header className="welcome-page-header">
        <div className="w-75">
          <img
            src="https://res.cloudinary.com/dmlk7cxkm/image/upload/v1757658476/Screenshot_2025-09-12_115736_slf6ec.png"
            alt="Delicios Food Plate"
            className="welcome-page-img"
          />
        </div>
        <div className="welcome-page-content">
          <h1 className="welcome-page-heading">WELCOME TO DELICIOUS FOODS</h1>
          <h2 className="veg-non-veg-heading">VEG & NON-VEG</h2>
          <Link to="/dishes" className="go-to-menu-button">
            Go to Menu &nbsp;
            <FaArrowRightLong />
          </Link>
        </div>
      </header>
    </main>
  );
}

export default WelcomePage;
