import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { categories } from "../data/products";

const Footer = () => {
  return (
    <footer className="bg-dark text-light pt-5 pb-3 mt-5">
      <div className="container">
        <div className="row g-4">
          <div className="col-12 col-md-6 col-lg-4">
            <h5 className="fw-bold">StyleHub</h5>
            <p className="text-secondary">
              Your one-stop fashion destination. Discover the latest trends in
              clothing, footwear and accessories at the best prices.
            </p>
            <div className="d-flex gap-3">
              <FaFacebookF />
              <FaInstagram />
              <FaTwitter />
            </div>
          </div>

          <div className="col-6 col-md-3 col-lg-2">
            <h6 className="fw-bold">Quick Links</h6>
            <ul className="list-unstyled">
              <li>
                <Link className="text-secondary text-decoration-none" to="/">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  className="text-secondary text-decoration-none"
                  to="/products"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  className="text-secondary text-decoration-none"
                  to="/cart"
                >
                  Cart
                </Link>
              </li>
              <li>
                <Link
                  className="text-secondary text-decoration-none"
                  to="/wishlist"
                >
                  Wishlist
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-6 col-md-3 col-lg-2">
            <h6 className="fw-bold">Categories</h6>
            <ul className="list-unstyled">
              {categories.map((cat) => (
                <li key={cat}>
                  <Link
                    className="text-secondary text-decoration-none"
                    to={`/category/${cat}`}
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-12 col-md-6 col-lg-4">
            <h6 className="fw-bold">Contact Us</h6>
            <p className="text-secondary mb-1">
              <FaMapMarkerAlt className="me-2" />
              Dhaka, Bangladesh
            </p>
            <p className="text-secondary mb-1">
              <FaPhoneAlt className="me-2" />
              +880 1234 567890
            </p>
            <p className="text-secondary">
              <FaEnvelope className="me-2" />
              support@stylehub.com
            </p>
          </div>
        </div>

        <hr className="border-secondary" />
        <p className="text-center text-secondary mb-0">
          &copy; {new Date().getFullYear()} StyleHub. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;