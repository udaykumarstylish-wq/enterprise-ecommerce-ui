import { useContext } from "react";
import { CartContext } from "../cart/cart.context";
import "../../styles/products.css";

const ProductCard = ({ product }) => {
  const { addToCart, removeFromCart, cartItems } = useContext(CartContext);
  // find existing cart entry (if any)
  const existingItem = cartItems.find((item) => item.id === product?.id);

  if (!product) return null;

  const handleAdd = () => {
    addToCart(product);
  };

  return (
    <div className="product-card">
      <img src={product.image || ""} alt={product.title} />
      <h4>{product.title}</h4>
      <p>${product.price}</p>

      {/* show quantity if already in cart */}
      {existingItem && (
        <p className="in-cart-label">In cart: {existingItem.quantity}</p>
      )}

      <button className="add-btn" onClick={handleAdd}>
        {existingItem ? "Add More" : "Add To Cart"}
      </button>

      {existingItem && (
        <button className="remove-btn" onClick={() => removeFromCart(product)}>
          Remove From Cart
        </button>
      )}
    </div>
  );
};
export default ProductCard;
