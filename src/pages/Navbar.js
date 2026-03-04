import { useContext } from "react";
import { CartContext } from "../features/cart/cart.context";
import { AuthContext } from "../features/auth/auth.context";
import "../styles/navbar.css";


const Navbar = () => {
  const { cartItems } = useContext(CartContext);
  const { logout } = useContext(AuthContext);

  return (
    <nav className="navbar">
      <h1>WorkSphere Shop</h1>

      <div className="nav-links">
        <h1 className="dashboard-title">Dashboard</h1>
        <h3 className="cart-count">Cart ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})</h3>
        <button className=" logout" onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
