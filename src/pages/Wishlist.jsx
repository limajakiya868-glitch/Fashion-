import { Link } from "react-router-dom";
import { FaHeart, FaShoppingCart, FaTrash } from "react-icons/fa";
import { useApp } from "../context/AppContext";
import Rating from "../components/Rating";

const Wishlist = () => {
  const { wishlist, removeFromWishlist, moveToCart } = useApp();

  if (wishlist.length === 0) {
    return (
      <div className="container py-5 text-center">
        <FaHeart size={70} className="text-secondary mb-3" />
        <h3 className="fw-bold">Your wishlist is empty</h3>
        <p className="text-muted">
          Save your favorite items here and buy them later.
        </p>
        <Link to="/products" className="btn btn-dark btn-lg mt-2">
          Explore Products
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-4">
        My Wishlist{" "}
        <small className="text-muted fs-5">({wishlist.length} items)</small>
      </h2>

      <div className="row g-4">
        {wishlist.map((item) => (
          <div key={item.id} className="col-6 col-md-4 col-lg-3">
            <div className="card h-100 product-card border-0 shadow-sm">
              <Link to={`/product/${item.id}`}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="card-img-top product-img"
                />
              </Link>

              <div className="card-body d-flex flex-column">
                <small className="text-muted">{item.category}</small>

                <Link
                  to={`/product/${item.id}`}
                  className="text-decoration-none text-dark"
                >
                  <h6 className="card-title mt-1">{item.name}</h6>
                </Link>

                <Rating value={item.rating} />

                <div className="mt-2 mb-3">
                  <span className="fw-bold fs-5 me-2">৳{item.price}</span>
                  <span className="text-muted text-decoration-line-through">
                    ৳{item.oldPrice}
                  </span>
                </div>

                <div className="mt-auto d-grid gap-2">
                  <button
                    className="btn btn-dark"
                    onClick={() => moveToCart(item)}
                    disabled={item.stock === 0}
                  >
                    <FaShoppingCart className="me-2 mb-1" />
                    {item.stock === 0 ? "Out of Stock" : "Move to Cart"}
                  </button>

                  <button
                    className="btn btn-outline-danger"
                    onClick={() => removeFromWishlist(item.id)}
                  >
                    <FaTrash className="me-2 mb-1" />
                    Remove
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;