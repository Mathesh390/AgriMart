import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";

import DashBoard from "./pages/DashBoard";
import AISummary from "./pages/AISummary";
import { LoginPage } from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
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
              path="/ai"
              element={<AISummary />}
            />

            <Route
              path="/login"
              element={<LoginPage />}
            />
            <Route path="/register" element={<RegisterPage/>}/>

          </Routes>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default App;