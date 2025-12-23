import "./App.css";
import Footer from "./Components/Footer";
import Header from "./Components/Header";
import Toast from "./Components/Toast";
import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import CartPage from "./Pages/CartPage";
import ProductPaga from "./Pages/ProductPaga";
import WishlistPage from "./Pages/WishlistPage";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchProducts } from "./store/slices/productsSlice";

function App() {
  const dispatch = useDispatch();

  // Fetch products on app mount
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <>
      <Header />
        <Routes>
        <Route path="/" index element={<Home />} />
        <Route path="/CartPage" element={<CartPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/ProductPaga/:id" element={<ProductPaga />} />
        </Routes>
      <Footer />
      <Toast />
    </>
  );
}

export default App;
