import { Outlet, Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../features/cart/cart.context";
import "../styles/layout.css";
import Navbar from "../pages/Navbar";

const MainLayout = () => {
  const { cartItems } = useContext(CartContext);

  return (
    <div>
      <nav className="navbar">
        <Navbar />
      </nav>
      <div className="container">
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
