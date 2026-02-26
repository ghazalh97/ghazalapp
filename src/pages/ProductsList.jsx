import { Link } from "react-router-dom";
import { products } from "../data/products";

export default function ProductsList() {
  return (
    <div className="grid">
      {products.map(p => (
        <div key={p.id} className="card">
          <h3>{p.name}</h3>
          <span>{p.price}</span>
          <Link to={p.id} className="btn">View</Link>
        </div>
      ))}
    </div>
  );
}