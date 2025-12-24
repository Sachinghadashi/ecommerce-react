import { useParams } from "react-router-dom";
import { products } from "../data";

export default function Category() {
  const { name } = useParams();
  const filtered = products.filter(p => p.category === name);

  return (
    <>
      <h2>{name} Products</h2>
      {filtered.map(p => <p key={p.id}>{p.name}</p>)}
    </>
  );
}
