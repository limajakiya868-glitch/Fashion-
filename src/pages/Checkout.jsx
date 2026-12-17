import { useRef, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^01[3-9]\d{8}$/;

const paymentMethods = ["Cash on Delivery", "bKash", "Nagad", "Credit / Debit Card"];

const Checkout = () => {
  const { cart, subtotal, shipping, total, user, placeOrder } = useApp();
  const navigate = useNavigate();
  const orderPlaced = useRef(false);

  const [form, setForm] = useState({
    name: user ? user.name : "",
    email: user ? user.email : "",
    phone: "",
    address: "",
    payment: "Cash on Delivery",
  });
  const [errors, setErrors] = useState({});

  if (cart.length === 0) {
    return orderPlaced.current ? null : <Navigate to="/cart" replace />;
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailPattern.test(form.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!phonePattern.test(form.phone.trim())) {
      newErrors.phone = "Enter a valid 11 digit number (e.g. 01712345678)";
    }

    if (!form.address.trim()) {
      newErrors.address = "Delivery address is required";
    } else if (form.address.trim().length < 10) {
      newErrors.address = "Please enter a complete address";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      orderPlaced.current = true;

      const order = placeOrder({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        payment: form.payment,
      });

      navigate("/order-success", { state: { order }, replace: true });
    }
  };

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-4">Checkout</h2>

      <form onSubmit={handleSubmit} noValidate>
        <div className="row g-4">
          <div className="col-12 col-lg-7">
            <div className="card border-0 shadow-sm mb-4">
              <div className="card-body p-4">
                <h5 className="fw-bold mb-3">Customer Information</h5>

                <div className="row g-3">
                  <div className="col-12 col-md-6">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      className={`form-control ${errors.name ? "is-invalid" : ""}`}
                      value={form.name}
                      onChange={handleChange}
                    />
                    <div className="invalid-feedback">{errors.name}</div>
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      className={`form-control ${errors.email ? "is-invalid" : ""}`}
                      value={form.email}
                      onChange={handleChange}
                    />
                    <div className="invalid-feedback">{errors.email}</div>
                  </div>

                  <div className="col-12">
                    <label className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      className={`form-control ${errors.phone ? "is-invalid" : ""}`}
                      placeholder="01712345678"
                      value={form.phone}
                      onChange={handleChange}
                    />
                    <div className="invalid-feedback">{errors.phone}</div>
                  </div>

                  <div className="col-12">
                    <label className="form-label">Delivery Address</label>
                    <textarea
                      name="address"
                      rows="3"
                      className={`form-control ${errors.address ? "is-invalid" : ""}`}
                      placeholder="House, road, area, city"
                      value={form.address}
                      onChange={handleChange}
                    ></textarea>
                    <div className="invalid-feedback">{errors.address}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="card border-0 shadow-sm">
              <div className="card-body p-4">
                <h5 className="fw-bold mb-3">Payment Method</h5>

                {paymentMethods.map((method) => (
                  <div className="form-check mb-2" key={method}>
                    <input
                      className="form-check-input"
                      type="radio"
                      name="payment"
                      id={method}
                      value={method}
                      checked={form.payment === method}
                      onChange={handleChange}
                    />
                    <label className="form-check-label" htmlFor={method}>
                      {method}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-5">
            <div
              className="card border-0 shadow-sm position-sticky"
              style={{ top: "90px" }}
            >
              <div className="card-body p-4">
                <h5 className="fw-bold mb-3">Order Summary</h5>

                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="d-flex align-items-center mb-3"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="rounded-2 me-3"
                      style={{ width: "55px", height: "55px", objectFit: "cover" }}
                    />
                    <div className="flex-grow-1">
                      <div className="fw-semibold small">{item.name}</div>
                      <small className="text-muted">
                        ৳{item.price} x {item.quantity}
                      </small>
                    </div>
                    <span className="fw-semibold">
                      ৳{item.price * item.quantity}
                    </span>
                  </div>
                ))}

                <hr />

                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Subtotal</span>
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

                <button type="submit" className="btn btn-dark btn-lg w-100">
                  Place Order
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Checkout;