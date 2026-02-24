import { useContext } from 'react';
import { CartContext } from '../cart/cart.context';
import '../../styles/products.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className='product-card'>
      <img src={product.image} alt={product.title} />
      <h4>{product.title}</h4>
      <p>${product.price}</p>
      <button onClick={() => addToCart(product)}>Add To Cart</button>
    </div>
  );
};

export default ProductCard;