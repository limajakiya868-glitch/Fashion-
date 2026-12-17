import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { useApp } from "../context/AppContext";
import { categories } from "../data/products";
import ProductCard from "../components/ProductCard";

const categoryImages = {
  Men: "https://picsum.photos/seed/cat-men/400/300",
  Women: "https://picsum.photos/seed/cat-women/400/300",
  Kids: "https://picsum.photos/seed/cat-kids/400/300",
  Footwear: "https://picsum.photos/seed/cat-footwear/400/300",
  Accessories: "https://picsum.photos/seed/cat-accessories/400/300",
};

const SectionTitle = ({ title, link }) => (
  <div className="d-flex justify-content-between align-items-center mb-4">
    <h3 className="fw-bold mb-0">{title}</h3>
    {link && (
      <Link to={link} className="btn btn-outline-dark btn-sm">
        View All
      </Link>
    )}
  </div>
);

const Home = () => {
  const { products } = useApp();
  const [email, setEmail] = useState("");

  const featured = products.filter((p) => p.featured).slice(0, 8);

  const latest = [...products].sort((a, b) => b.id - a.id).slice(0, 4);

  const discounted = [...products]
    .sort(
      (a, b) =>
        (b.oldPrice - b.price) / b.oldPrice -
        (a.oldPrice - a.price) / a.oldPrice
    )
    .slice(0, 4);

  const handleSubscribe = (e) => {
    e.preventDefault();
    toast.success("Thank you for subscribing!");
    setEmail("");
  };

  return (
    <>
      <section className="hero d-flex align-items-center">
        <div className="container text-center text-lg-start">
          <h1 className="display-3 fw-bold">
            Style That <span className="text-warning">Defines</span> You
          </h1>
          <p className="lead col-lg-6 px-0">
            Discover the latest fashion trends for men, women and kids. Premium
            quality at unbeatable prices.
          </p>
          <Link to="/products" className="btn btn-warning btn-lg mt-2 px-5">
            Shop Now
          </Link>
        </div>
      </section>

      <section className="container py-5">
        <SectionTitle title="Featured Products" link="/products" />
        <div className="row g-4">
          {featured.map((product) => (
            <div key={product.id} className="col-6 col-md-4 col-lg-3">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-5">
        <div className="container">
          <SectionTitle title="Popular Categories" />
          <div className="row g-4">
            {categories.map((cat) => (
              <div key={cat} className="col-6 col-md-4 col-lg">
                <Link
                  to={`/category/${cat}`}
                  className="text-decoration-none text-dark"
                >
                  <div className="card category-card product-card border-0 shadow-sm">
                    <img src={categoryImages[cat]} alt={cat} className="card-img-top" />
                    <div className="card-body text-center">
                      <h6 className="fw-bold mb-0">{cat}</h6>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-5">
        <SectionTitle title="Latest Products" link="/products" />
        <div className="row g-4">
          {latest.map((product) => (
            <div key={product.id} className="col-6 col-md-4 col-lg-3">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-5">
        <div className="container">
          <SectionTitle title="Discount Products" link="/products" />
          <div className="row g-4">
            {discounted.map((product) => (
              <div key={product.id} className="col-6 col-md-4 col-lg-3">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-5">
        <div className="bg-dark text-light rounded-4 p-4 p-md-5 text-center">
          <h3 className="fw-bold">Subscribe to Our Newsletter</h3>
          <p className="text-secondary">
            Get the latest offers and fashion updates straight to your inbox.
          </p>
          <form
            onSubmit={handleSubscribe}
            className="row g-2 justify-content-center"
          >
            <div className="col-12 col-md-6 col-lg-5">
              <input
                type="email"
                className="form-control form-control-lg"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="col-12 col-md-auto">
              <button type="submit" className="btn btn-warning btn-lg w-100">
                Subscribe
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
};

export default Home;