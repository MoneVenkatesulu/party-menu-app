import { Link } from "react-router-dom";

import { FaArrowRight } from "react-icons/fa6";

function NotFound() {
  return (
    <section className="no-content-view">
      <img
        src="https://res.cloudinary.com/dmlk7cxkm/image/upload/v1757833026/Screenshot_2025-09-14_122553_sg22ql.png"
        alt="page not found"
        className="no-content-img"
      />
      <div>
        <h3>Page Not Found</h3>
        <Link to="/" className="text-decoration-none">
          Go to Home
          <FaArrowRight className="ms-2" />
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
