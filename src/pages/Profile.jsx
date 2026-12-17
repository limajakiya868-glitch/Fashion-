import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaBoxOpen, FaHeart, FaShoppingCart, FaSignOutAlt } from "react-icons/fa";
import { useApp } from "../context/AppContext";

const Profile = () => {
  const { user, orders, wishlist, cartCount, logout } = useApp();
  const navigate = useNavigate();
  const [openOrder, setOpenOrder] = useState(null);

  const myOrders = orders.filter((order) => order.userEmail === user.email);
  const totalSpent = myOrders.reduce((sum, order) => sum + order.total, 0);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const toggleOrder = (orderId) => {
    setOpenOrder(openOrder === orderId ? null : orderId);
  };

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-4">My Profile</h2>

      <div className="row g-4">
        <div className="col-12 col-lg-4">
          <div className="card border-0 shadow-sm text-center">
            <div className="card-body p-4">
              <div
                className="rounded-circle bg-dark text-white d-inline-flex align-items-center justify-content-center fw-bold mb-3"
                style={{ width: "90px", height: "90px", fontSize: "36px" }}
              >
                {user.name.charAt(0).toUpperCase()}
              </div>

              <h4 className="fw-bold mb-1">{user.name}</h4>
              <p className="text-muted mb-4">{user.email}</p>

              <div className="row g-2 mb-4">
                <div className="col-4">
                  <div className="border rounded-3 p-2">
                    <FaBoxOpen className="text-dark mb-1" />
                    <div className="fw-bold">{myOrders.length}</div>
                    <small className="text-muted">Orders</small>
                  </div>
                </div>
                <div className="col-4">
                  <div className="border rounded-3 p-2">
                    <FaHeart className="text-danger mb-1" />
                    <div className="fw-bold">{wishlist.length}</div>
                    <small className="text-muted">Wishlist</small>
                  </div>
                </div>
                <div className="col-4">
                  <div className="border rounded-3 p-2">
                    <FaShoppingCart className="text-dark mb-1" />
                    <div className="fw-bold">{cartCount}</div>
                    <small className="text-muted">In Cart</small>
                  </div>
                </div>
              </div>

              <div className="d-flex justify-content-between border-top pt-3 mb-4">
                <span className="text-muted">Total Spent</span>
                <span className="fw-bold">৳{totalSpent}</span>
              </div>

              <button
                className="btn btn-outline-danger w-100"
                onClick={handleLogout}
              >
                <FaSignOutAlt className="me-2 mb-1" />
                Logout
              </button>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-8">
          <h4 className="fw-bold mb-3">Order History</h4>

          {myOrders.length === 0 ? (
            <div className="card border-0 shadow-sm">
              <div className="card-body text-center py-5">
                <FaBoxOpen size={60} className="text-secondary mb-3" />
                <h5 className="fw-bold">No orders yet</h5>
                <p className="text-muted">
                  When you place an order, it will show up here.
                </p>
                <Link to="/products" className="btn btn-dark">
                  Start Shopping
                </Link>
              </div>
            </div>
          ) : (
            myOrders.map((order) => (
              <div key={order.orderId} className="card border-0 shadow-sm mb-3">
                <div className="card-body">
                  <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2">
                    <div>
                      <span className="badge bg-dark me-2">{order.orderId}</span>
                      <small className="text-muted">{order.date}</small>
                    </div>
                    <div className="d-flex align-items-center gap-3">
                      <span className="fw-bold">৳{order.total}</span>
                      <button
                        className="btn btn-outline-dark btn-sm"
                        onClick={() => toggleOrder(order.orderId)}
                      >
                        {openOrder === order.orderId ? "Hide Details" : "View Details"}
                      </button>
                    </div>
                  </div>

                  {openOrder === order.orderId && (
                    <div className="mt-3 pt-3 border-top">
                      {order.items.map((item) => (
                        <div
                          key={item.id}
                          className="d-flex align-items-center mb-2"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="rounded-2 me-3"
                            style={{ width: "50px", height: "50px", objectFit: "cover" }}
                          />
                          <div className="flex-grow-1">
                            <div className="fw-semibold small">{item.name}</div>
                            <small className="text-muted">
                              ৳{item.price} x {item.quantity}
                            </small>
                          </div>
                          <span>৳{item.price * item.quantity}</span>
                        </div>
                      ))}

                      <div className="border-top pt-2 mt-2 small">
                        <div className="d-flex justify-content-between">
                          <span className="text-muted">Subtotal</span>
                          <span>৳{order.subtotal}</span>
                        </div>
                        <div className="d-flex justify-content-between">
                          <span className="text-muted">Shipping</span>
                          <span>৳{order.shipping}</span>
                        </div>
                        <div className="d-flex justify-content-between mt-2">
                          <span className="text-muted">Payment</span>
                          <span>{order.customer.payment}</span>
                        </div>
                        <div className="d-flex justify-content-between">
                          <span className="text-muted">Delivery to</span>
                          <span className="text-end">{order.customer.address}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;