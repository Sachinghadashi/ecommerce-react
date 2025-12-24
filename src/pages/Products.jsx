import { products } from "../data";
import ProductCard from "../components/ProductCard";

export default function Products() {
  return (
    <>
      <h2>Products</h2>
      <div className="grid">
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </>
  );
}
