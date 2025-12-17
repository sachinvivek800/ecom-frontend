import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  if (!product) return null;

  return (
    <div className="col-sm-12 col-md-6 col-lg-3 my-3">
      <div className="card p-3 rounded h-100">
        <img
          className="card-img-top mx-auto"
          src={product.images?.[0]?.image || "https://via.placeholder.com/300"}
          alt={product.name || "Product Image"}
          style={{ height: "200px", objectFit: "contain" }}
        />

        <div className="card-body d-flex flex-column">
          <h5 className="card-title">
            <Link to={`/product/${product._id}`}>
              {product.name || "Unnamed Product"}
            </Link>
          </h5>

          <div className="ratings mt-auto">
            <div className="rating-outer">
              <div
                className="rating-inner"
                style={{
                  width: `${((product.ratings || 0) / 5) * 100}%`
                }}
              ></div>
            </div>
          </div>

          <p className="card-text">
            ${product.price ?? "N/A"}
          </p>

          <Link
            to={`/product/${product._id}`}
            id="view_btn"
            className="btn btn-block btn-primary"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
