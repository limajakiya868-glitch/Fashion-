import { Link } from "react-router-dom";
import { FaHeart, FaRegHeart, FaShoppingCart } from "react-icons/fa";
import { useApp } from "../context/AppContext";
import Rating from "./Rating";

const ProductCard = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useApp();
  const liked = isInWishlist(product.id);
  const discount = Math.round(
    ((product.oldPrice - product.price) / product.oldPrice) * 100
  );

  return (
    <div className="card h-100 product-card border-0 shadow-sm">
      <div className="position-relative">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            className="card-img-top product-img"
          />
        </Link>

        {discount > 0 && (
          <span className="badge bg-danger position-absolute top-0 start-0 m-2">
            -{discount}%
          </span>
        )}

        <button
          className="btn btn-light btn-sm rounded-circle position-absolute top-0 end-0 m-2 shadow-sm"
          onClick={() => toggleWishlist(product)}
          aria-label="Toggle wishlist"
        >
          {liked ? <FaHeart className="text-danger" /> : <FaRegHeart />}
        </button>
      </div>

      <div className="card-body d-flex flex-column">
        <small className="text-muted">{product.category}</small>

        <Link
          to={`/product/${product.id}`}
          className="text-decoration-none text-dark"
        >
          <h6 className="card-title mt-1">{product.name}</h6>
        </Link>

        <Rating value={product.rating} />

        <div className="mt-2 mb-3">
          <span className="fw-bold fs-5 me-2">৳{product.price}</span>
          <span className="text-muted text-decoration-line-through">
            ৳{product.oldPrice}
          </span>
        </div>

        <button
          className="btn btn-dark mt-auto"
          onClick={() => addToCart(product)}
          disabled={product.stock === 0}
        >
          <FaShoppingCart className="me-2 mb-1" />
          {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;