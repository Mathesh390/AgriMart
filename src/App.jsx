import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";

import DashBoard from "./pages/DashBoard";
import { LoginPage } from "./pages/LoginPage";

import Product from "./components/Product";
import Farmers from "./components/Farmers";
import Orders from "./components/Orders";
import Customers from "./components/Customers";

import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Navbar />

      <div className="flex">

        <Sidebar />

        <div className="flex-1 p-5 bg-gray-100">

          <Routes>

            <Route
              path="/"
              element={<DashBoard />}
            />

            <Route
              path="/products"
              element={<Product />}
            />

            <Route
              path="/farmers"
              element={<Farmers />}
            />

            <Route
              path="/orders"
              element={<Orders />}
            />

            <Route
              path="/customers"
              element={<Customers />}
            />

            <Route
              path="/login"
              element={<LoginPage />}
            />

          </Routes>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default App;