import { useParams } from "react-router-dom";
import { products } from "../data";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function ProductView() {
  const { id } = useParams();
  const product = products.find(p => p.id == id);
  const { addToCart } = useContext(CartContext);

  return (
    <div className="product-view">
      <h2>{product.name}</h2>
      <p>₹{product.price}</p>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
}
