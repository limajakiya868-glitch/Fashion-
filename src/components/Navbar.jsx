import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaHeart, FaUser, FaStore } from "react-icons/fa";
import { useApp } from "../context/AppContext";
import { categories } from "../data/products";

const Navbar = () => {
  const { cartCount, wishlist, user, logout } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const navigate = useNavigate();

  const closeMenu = () => {
    setMenuOpen(false);
    setCatOpen(false);
  };

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/" onClick={closeMenu}>
          <FaStore className="me-2 mb-1" />
          StyleHub
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${menuOpen ? "show" : ""}`}>
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink className="nav-link" to="/" end onClick={closeMenu}>
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/products" onClick={closeMenu}>
                Products
              </NavLink>
            </li>
            <li className="nav-item dropdown">
              <button
                className="nav-link dropdown-toggle btn btn-link"
                type="button"
                onClick={() => setCatOpen(!catOpen)}
              >
                Categories
              </button>
              <ul className={`dropdown-menu ${catOpen ? "show" : ""}`}>
                {categories.map((cat) => (
                  <li key={cat}>
                    <Link
                      className="dropdown-item"
                      to={`/category/${cat}`}
                      onClick={closeMenu}
                    >
                      {cat}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          </ul>

          <ul className="navbar-nav align-items-lg-center gap-lg-3">
            <li className="nav-item">
              <Link
                className="nav-link position-relative"
                to="/wishlist"
                onClick={closeMenu}
              >
                <FaHeart size={18} />
                {wishlist.length > 0 && (
                  <span className="badge rounded-pill bg-danger position-absolute top-0 start-100 translate-middle">
                    {wishlist.length}
                  </span>
                )}
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="nav-link position-relative"
                to="/cart"
                onClick={closeMenu}
              >
                <FaShoppingCart size={18} />
                {cartCount > 0 && (
                  <span className="badge rounded-pill bg-danger position-absolute top-0 start-100 translate-middle">
                    {cartCount}
                  </span>
                )}
              </Link>
            </li>

            {user ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/profile" onClick={closeMenu}>
                    <FaUser className="me-1 mb-1" />
                    {user.name}
                  </Link>
                </li>
                <li className="nav-item">
                  <button
                    className="btn btn-outline-light btn-sm"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link
                    className="btn btn-outline-light btn-sm me-2"
                    to="/login"
                    onClick={closeMenu}
                  >
                    Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className="btn btn-light btn-sm"
                    to="/register"
                    onClick={closeMenu}
                  >
                    Register
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;