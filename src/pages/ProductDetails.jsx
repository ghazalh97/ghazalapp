import { useParams, useNavigate, Link } from "react-router-dom";
import { products } from "../data/products";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="card">
        <h2>Product not found ❌</h2>
        <Link to="/products">Back</Link>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>{product.name}</h2>
      <p><b>Price:</b> {product.price}</p>
      <p><b>Category:</b> {product.category}</p>
      <p>{product.description}</p>
      <button className="btn" onClick={() => navigate(-1)}>Back</button>
    </div>
  );
}