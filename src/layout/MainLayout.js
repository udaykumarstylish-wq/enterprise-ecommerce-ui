import { Outlet, Link } from 'react-router-dom';
import { useContext } from 'react';
import { CartContext } from '../features/cart/cart.context';
import '../styles/layout.css';

const MainLayout = () => {
  const { cartItems } = useContext(CartContext);

  return (
    <div>
      <nav className='navbar'>
        <div className='logo'>WorkSphere Shop</div>
        <div>
          <Link to='/'>Dashboard</Link>
          <Link to='/cart'>Cart ({cartItems.length})</Link>
        </div>
      </nav>
      <div className='container'>
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;