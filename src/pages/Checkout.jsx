import { Link } from "react-router-dom";

export default function Checkout() {
  return (
    <>
      <h2>Checkout</h2>
      <button>
        <Link to="/order-confirmation">Place Order</Link>
      </button>
    </>
  );
}
