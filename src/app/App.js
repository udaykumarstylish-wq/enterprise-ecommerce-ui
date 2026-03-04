import { Routes, Route } from "react-router-dom";
import LoginPage from "../pages/LoginPage";
import DashboardPage from "../pages/DashboardPage";
import CartPage from "../features/cart/CartPage";
import PrivateRoute from "../routes/PrivateRoute";
import MainLayout from "../layout/MainLayout";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<PrivateRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/cart" element={<CartPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
export default App;
