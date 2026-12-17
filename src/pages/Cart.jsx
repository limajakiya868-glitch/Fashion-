import { Link, useNavigate } from "react-router-dom";
import { FaMinus, FaPlus, FaTrash, FaShoppingBag } from "react-icons/fa";
import { useApp } from "../context/AppContext";

const Cart = () => {
  const {
    cart,
    cartCount,
    subtotal,
    shipping,
    total,
    increaseQty,
    decreaseQty,
    removeFromCart,
    clearCart,
  } = useApp();

  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="container py-5 text-center">
        <FaShoppingBag size={70} className="text-secondary mb-3" />
        <h3 className="fw-bold">Your cart is empty</h3>
        <p className="text-muted">
          Looks like you have not added anything to your cart yet.
        </p>
        <Link to="/products" className="btn btn-dark btn-lg mt-2">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold mb-0">
          Shopping Cart <small className="text-muted fs-5">({cartCount} items)</small>
        </h2>
        <button className="btn btn-outline-danger btn-sm" onClick={clearCart}>
          Clear Cart
        </button>
      </div>

      <div className="row g-4">
        <div className="col-12 col-lg-8">
          {cart.map((item) => (
            <div key={item.id} className="card border-0 shadow-sm mb-3">
              <div className="card-body">
                <div className="row align-items-center g-3">
                  <div className="col-4 col-md-2">
                    <Link to={`/product/${item.id}`}>
                      <img
                        src={item.image}
                        alt={item.name}
                        className="img-fluid rounded-2"
                        style={{ height: "90px", width: "100%", objectFit: "cover" }}
                      />
                    </Link>
                  </div>

                  <div className="col-8 col-md-4">
                    <small className="text-muted">{item.category}</small>
                    <Link
                      to={`/product/${item.id}`}
                      className="text-decoration-none text-dark"
                    >
                      <h6 className="mb-1">{item.name}</h6>
                    </Link>
                    <span className="fw-semibold">৳{item.price}</span>
                  </div>

                  <div className="col-6 col-md-3">
                    <div className="input-group input-group-sm" style={{ maxWidth: "130px" }}>
                      <button
                        className="btn btn-outline-dark"
                        onClick={() => decreaseQty(item.id)}
                        disabled={item.quantity <= 1}
                      >
                        <FaMinus size={10} />
                      </button>
                      <span className="form-control text-center">{item.quantity}</span>
                      <button
                        className="btn btn-outline-dark"
                        onClick={() => increaseQty(item.id)}
                        disabled={item.quantity >= item.stock}
                      >
                        <FaPlus size={10} />
                      </button>
                    </div>
                    {item.quantity >= item.stock && (
                      <small className="text-danger">Max stock reached</small>
                    )}
                  </div>

                  <div className="col-6 col-md-3 text-end">
                    <div className="fw-bold mb-2">
                      ৳{item.price * item.quantity}
                    </div>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <FaTrash className="me-1 mb-1" />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <Link to="/products" className="btn btn-outline-dark mt-2">
            &larr; Continue Shopping
          </Link>
        </div>

        <div className="col-12 col-lg-4">
          <div className="card border-0 shadow-sm position-sticky" style={{ top: "90px" }}>
            <div className="card-body">
              <h5 className="fw-bold mb-3">Order Summary</h5>

              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Subtotal ({cartCount} items)</span>
                <span>৳{subtotal}</span>
              </div>

              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Shipping</span>
                <span>৳{shipping}</span>
              </div>

              <hr />

              <div className="d-flex justify-content-between mb-4">
                <span className="fw-bold fs-5">Total</span>
                <span className="fw-bold fs-5">৳{total}</span>
              </div>

              <button
                className="btn btn-dark btn-lg w-100"
                onClick={() => navigate("/checkout")}
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;