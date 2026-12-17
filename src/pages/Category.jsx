import { Link, useParams } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { categories } from "../data/products";
import ProductCard from "../components/ProductCard";

const Category = () => {
  const { name } = useParams();
  const { products } = useApp();

  if (!categories.includes(name)) {
    return (
      <div className="container py-5 text-center">
        <h3>Category not found</h3>
        <Link to="/products" className="btn btn-dark mt-3">
          Browse All Products
        </Link>
      </div>
    );
  }

  const categoryProducts = products.filter((p) => p.category === name);

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-1">{name}</h2>
      <p className="text-muted">{categoryProducts.length} products found</p>

      <div className="d-flex flex-wrap gap-2 mb-4">
        {categories.map((cat) => (
          <Link
            key={cat}
            to={`/category/${cat}`}
            className={`btn btn-sm ${
              cat === name ? "btn-dark" : "btn-outline-dark"
            }`}
          >
            {cat}
          </Link>
        ))}
      </div>

      <div className="row g-4">
        {categoryProducts.map((product) => (
          <div key={product.id} className="col-6 col-md-4 col-lg-3">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Category;