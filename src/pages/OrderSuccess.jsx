import { Link, Navigate, useLocation } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";
import { useApp } from "../context/AppContext";

const OrderSuccess = () => {
  const { state } = useLocation();
  const { orders } = useApp();

  const order = state && state.order ? state.order : orders[0];

  if (!order) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-8">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4 p-md-5">
              <div className="text-center mb-4">
                <FaCheckCircle size={70} className="text-success mb-3" />
                <h2 className="fw-bold">Order Placed Successfully!</h2>
                <p className="text-muted mb-1">
                  Thank you for shopping with us, {order.customer.name}.
                </p>
                <p className="mb-0">
                  Your Order ID:{" "}
                  <span className="badge bg-dark fs-6">{order.orderId}</span>
                </p>
              </div>

              <div className="row g-3 mb-4">
                <div className="col-12 col-md-6">
                  <h6 className="fw-bold">Delivery Details</h6>
                  <p className="mb-0">{order.customer.name}</p>
                  <p className="mb-0 text-muted">{order.customer.phone}</p>
                  <p className="mb-0 text-muted">{order.customer.address}</p>
                </div>
                <div className="col-12 col-md-6">
                  <h6 className="fw-bold">Order Info</h6>
                  <p className="mb-0 text-muted">Date: {order.date}</p>
                  <p className="mb-0 text-muted">
                    Payment: {order.customer.payment}
                  </p>
                </div>
              </div>

              <h6 className="fw-bold">Ordered Products</h6>
              <div className="table-responsive">
                <table className="table align-middle">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th className="text-center">Qty</th>
                      <th className="text-end">Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {order.items.map((item) => (
                      <tr key={item.id}>
                        <td>
                          <img
                            src={item.image}
                            alt={item.name}
                            className="rounded-2 me-2"
                            style={{ width: "45px", height: "45px", objectFit: "cover" }}
                          />
                          {item.name}
                        </td>
                        <td className="text-center">{item.quantity}</td>
                        <td className="text-end">৳{item.price * item.quantity}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="border-top pt-3">
                <div className="d-flex justify-content-between mb-1">
                  <span className="text-muted">Subtotal</span>
                  <span>৳{order.subtotal}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Shipping</span>
                  <span>৳{order.shipping}</span>
                </div>
                <div className="d-flex justify-content-between">
                  <span className="fw-bold fs-5">Total Amount</span>
                  <span className="fw-bold fs-5">৳{order.total}</span>
                </div>
              </div>

              <div className="d-flex flex-column flex-sm-row gap-2 justify-content-center mt-4">
                <Link to="/" className="btn btn-dark btn-lg">
                  Back to Home
                </Link>
                <Link to="/products" className="btn btn-outline-dark btn-lg">
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;