import { useEffect, useState } from "react";
import { ClipLoader } from "react-spinners";
import { FaSearch, FaFilter } from "react-icons/fa";
import { useApp, MAX_PRICE } from "../context/AppContext";
import { categories } from "../data/products";
import ProductCard from "../components/ProductCard";

const Products = () => {
  const {
    filteredProducts,
    search,
    setSearch,
    category,
    setCategory,
    maxPrice,
    setMaxPrice,
    sort,
    setSort,
    resetFilters,
  } = useApp();

  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div
        className="d-flex flex-column justify-content-center align-items-center"
        style={{ minHeight: "60vh" }}
      >
        <ClipLoader color="#212529" size={60} />
        <p className="mt-3 text-muted">Loading products...</p>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold mb-0">All Products</h2>
        <button
          className="btn btn-dark d-lg-none"
          onClick={() => setShowFilters(!showFilters)}
        >
          <FaFilter className="me-2 mb-1" />
          Filters
        </button>
      </div>

      <div className="row g-4">
        <aside className="col-12 col-lg-3">
          <div
            className={`card border-0 shadow-sm p-3 ${
              showFilters ? "d-block" : "d-none"
            } d-lg-block`}
          >
            <h5 className="fw-bold mb-3">Filters</h5>

            <div className="mb-4">
              <label className="form-label fw-semibold">Search</label>
              <div className="input-group">
                <span className="input-group-text">
                  <FaSearch />
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search products..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold">Category</label>
              <div className="list-group">
                {["All", ...categories].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`list-group-item list-group-item-action ${
                      category === cat ? "active" : ""
                    }`}
                    onClick={() => setCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold">
                Max Price: ৳{maxPrice}
              </label>
              <input
                type="range"
                className="form-range"
                min="0"
                max={MAX_PRICE}
                step="100"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
              />
              <div className="d-flex justify-content-between small text-muted">
                <span>৳0</span>
                <span>৳{MAX_PRICE}</span>
              </div>
            </div>

            <button className="btn btn-outline-danger" onClick={resetFilters}>
              Reset Filters
            </button>
          </div>
        </aside>

        <section className="col-12 col-lg-9">
          <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2 mb-3">
            <p className="mb-0 text-muted">
              Showing <strong>{filteredProducts.length}</strong> products
            </p>

            <select
              className="form-select w-auto"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="default">Sort by: Default</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-5">
              <h4>No products found</h4>
              <p className="text-muted">
                Try changing your search or filters.
              </p>
              <button className="btn btn-dark" onClick={resetFilters}>
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="row g-4">
              {filteredProducts.map((product) => (
                <div key={product.id} className="col-6 col-md-4">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Products;