import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FaHeart, FaRegHeart, FaShoppingCart, FaMinus, FaPlus } from "react-icons/fa";
import { useApp } from "../context/AppContext";
import Rating from "../components/Rating";
import ProductCard from "../components/ProductCard";

const ProductDetails = () => {
  const { id } = useParams();
  const { products, addToCart, toggleWishlist, isInWishlist } = useApp();

  const product = products.find((p) => p.id === Number(id));

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedImage(0);
    setQuantity(1);
  }, [id]);

  if (!product) {
    return (
      <div className="container py-5 text-center">
        <h3>Product not found</h3>
        <Link to="/products" className="btn btn-dark mt-3">
          Back to Products
        </Link>
      </div>
    );
  }

  const liked = isInWishlist(product.id);
  const discount = Math.round(
    ((product.oldPrice - product.price) / product.oldPrice) * 100
  );
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const increase = () => {
    if (quantity < product.stock) setQuantity(quantity + 1);
  };

  const decrease = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  let stockBadge;
  if (product.stock === 0) {
    stockBadge = <span className="badge bg-danger">Out of Stock</span>;
  } else if (product.stock <= 10) {
    stockBadge = (
      <span className="badge bg-warning text-dark">
        Only {product.stock} left in stock
      </span>
    );
  } else {
    stockBadge = (
      <span className="badge bg-success">In Stock ({product.stock} available)</span>
    );
  }

  return (
    <div className="container py-4">
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/">Home</Link>
          </li>
          <li className="breadcrumb-item">
            <Link to={`/category/${product.category}`}>{product.category}</Link>
          </li>
          <li className="breadcrumb-item active">{product.name}</li>
        </ol>
      </nav>

      <div className="row g-4 g-lg-5">
        <div className="col-12 col-md-6">
          <img
            src={product.images[selectedImage]}
            alt={product.name}
            className="img-fluid rounded-3 shadow-sm w-100"
            style={{ maxHeight: "550px", objectFit: "cover" }}
          />

          <div className="d-flex gap-2 mt-3">
            {product.images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`${product.name} ${index + 1}`}
                className={`rounded-2 ${
                  selectedImage === index ? "border border-3 border-dark" : "border"
                }`}
                style={{
                  width: "80px",
                  height: "80px",
                  objectFit: "cover",
                  cursor: "pointer",
                }}
                onClick={() => setSelectedImage(index)}
              />
            ))}
          </div>
        </div>

        <div className="col-12 col-md-6">
          <small className="text-muted text-uppercase">{product.category}</small>
          <h2 className="fw-bold mt-1">{product.name}</h2>

          <div className="mb-3">
            <Rating value={product.rating} />
          </div>

          <div className="mb-3">
            <span className="fw-bold fs-2 me-3">৳{product.price}</span>
            <span className="text-muted text-decoration-line-through fs-5 me-2">
              ৳{product.oldPrice}
            </span>
            {discount > 0 && <span className="badge bg-danger">-{discount}%</span>}
          </div>

          <p className="text-secondary">{product.description}</p>

          <div className="mb-4">{stockBadge}</div>

          {product.stock > 0 && (
            <div className="d-flex align-items-center mb-4">
              <span className="fw-semibold me-3">Quantity:</span>
              <div className="input-group" style={{ width: "140px" }}>
                <button
                  className="btn btn-outline-dark"
                  onClick={decrease}
                  disabled={quantity <= 1}
                >
                  <FaMinus size={12} />
                </button>
                <span className="form-control text-center">{quantity}</span>
                <button
                  className="btn btn-outline-dark"
                  onClick={increase}
                  disabled={quantity >= product.stock}
                >
                  <FaPlus size={12} />
                </button>
              </div>
            </div>
          )}

          <div className="d-flex flex-column flex-sm-row gap-2">
            <button
              className="btn btn-dark btn-lg flex-grow-1"
              onClick={() => addToCart(product, quantity)}
              disabled={product.stock === 0}
            >
              <FaShoppingCart className="me-2 mb-1" />
              Add to Cart
            </button>

            <button
              className="btn btn-outline-danger btn-lg"
              onClick={() => toggleWishlist(product)}
            >
              {liked ? (
                <FaHeart className="me-2 mb-1" />
              ) : (
                <FaRegHeart className="me-2 mb-1" />
              )}
              {liked ? "In Wishlist" : "Add to Wishlist"}
            </button>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-5 pt-4">
          <h3 className="fw-bold mb-4">Related Products</h3>
          <div className="row g-4">
            {related.map((item) => (
              <div key={item.id} className="col-6 col-md-4 col-lg-3">
                <ProductCard product={item} />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetails;