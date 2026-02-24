import { useContext } from 'react';
import { CartContext } from './cart.context';
import '../../styles/cart.css';

const CartPage = () => {
  const { cartItems } = useContext(CartContext);

  return (
    <div>
      <h2>Your Cart</h2>
      <div className='cart-grid'>
        {cartItems.map((item, index) => (
          <div key={index} className='cart-card'>
            {item.title}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CartPage;