import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";

export default function ProductDetail({ cartItems, setcartItems }) {
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const { id } = useParams();

  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL}/product/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data.product))
      .catch(err => console.error(err));
  }, [id]);

  if (!product) {
    return <h3 className="text-center mt-5">Loading product...</h3>;
  }

  function addToCart() {
    const itemExist = cartItems.find(
      item => item.product._id === product._id
    );
    if (!itemExist) {
      setcartItems([...cartItems, { product, qty }]);
      toast.success("Cart Item added successfully!");
    }
  }

  return (
    <div className="container container-fluid">
      <div className="row f-flex justify-content-around">
        <div className="col-12 col-lg-5 img-fluid" id="product_image">
          <img
            src={product.images?.[0]?.image || "https://via.placeholder.com/500"}
            alt={product.name}
            height="500"
            width="500"
          />
        </div>

        <div className="col-12 col-lg-5 mt-5">
          <h3>{product.name}</h3>
          <p id="product_id">Product # {product._id}</p>

          <p id="product_price">${product.price}</p>

          <button
            type="button"
            onClick={addToCart}
            disabled={product.stock === 0}
            className="btn btn-primary"
          >
            Add to Cart
          </button>

          <p>
            Status:{" "}
            <span className={product.stock > 0 ? "text-success" : "text-danger"}>
              {product.stock > 0 ? "In Stock" : "Out of Stock"}
            </span>
          </p>

          <h4>Description:</h4>
          <p>{product.description}</p>
        </div>
      </div>
    </div>
  );
}
