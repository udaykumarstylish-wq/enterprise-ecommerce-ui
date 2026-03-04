import { useContext } from "react";
import { CartContext } from "./cart.context";

const CartPage = () => {
  const {
    cartItems,
    increaseQty,
    decreaseQty,
    removeFromCart,
    totalPrice
  } = useContext(CartContext);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Cart</h2>

      {cartItems.length === 0 && <p>No items in cart</p>}

      {cartItems.map((item) => (
        <div key={item.id} style={{ marginBottom: "15px" }}>
          <h4>{item.title}</h4>
          <p>${item.price}</p>
          <p>Quantity: {item.quantity}</p>

          <button onClick={() => increaseQty(item.id)}>+</button>
          <button onClick={() => decreaseQty(item.id)}>-</button>
          <button onClick={() => removeFromCart(item)}>
            Remove
          </button>
        </div>
      ))}

      <h3>Total: ${totalPrice.toFixed(2)}</h3>
    </div>
  );
};

export default CartPage;