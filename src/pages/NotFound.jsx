import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="container py-5 text-center">
      <h1 className="display-1 fw-bold text-dark">404</h1>
      <h3 className="fw-bold mb-3">Page Not Found</h3>
      <p className="text-muted col-md-6 mx-auto">
        Sorry, the page you are looking for does not exist or has been moved.
      </p>

      <div className="d-flex flex-column flex-sm-row gap-2 justify-content-center mt-4">
        <Link to="/" className="btn btn-dark btn-lg">
          Back to Home
        </Link>
        <Link to="/products" className="btn btn-outline-dark btn-lg">
          Browse Products
        </Link>
      </div>
    </div>
  );
};

export default NotFound;