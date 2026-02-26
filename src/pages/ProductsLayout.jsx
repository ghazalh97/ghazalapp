import { Outlet } from "react-router-dom";

export default function ProductsLayout() {
  return (
    <section className="page">
      <h1>Products</h1>
      <p>Choose what fits your body.</p>
      <Outlet />
    </section>
  );
}