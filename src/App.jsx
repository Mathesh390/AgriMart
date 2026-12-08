import { useState } from "react";
import { Routes, Route, Navigate, Link } from "react-router-dom";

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

function StartGate({ setIsLoggedIn }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-sm bg-white border rounded p-6 text-center space-y-4">
        <h1 className="text-2xl font-bold">AgriMart</h1>
        <p className="text-sm text-gray-600">
          Login to your account or register a new user
        </p>

        <div className="flex gap-3 justify-center">
          <Link
            to="/login"
            className="bg-blue-600 text-white px-4 py-2 rounded text-sm"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="bg-green-600 text-white px-4 py-2 rounded text-sm"
          >
            Register
          </Link>
        </div>
      </div>

      <div className="w-full max-w-md mt-4">
        <Routes>
          <Route path="/" element={<LoginPage setIsLoggedIn={setIsLoggedIn} />} />
          <Route
            path="/login"
            element={<LoginPage setIsLoggedIn={setIsLoggedIn} />}
          />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </div>
    </div>
  );
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isLoggedIn) {
    return <StartGate setIsLoggedIn={setIsLoggedIn} />;
  }

  return (
    <>
      <Navbar setIsLoggedIn={setIsLoggedIn} />

      <div className="flex">
        <Sidebar />

        <div className="flex-1 p-5 bg-gray-100">
          <Routes>
            <Route path="/" element={<DashBoard />} />
            <Route path="/products" element={<Product />} />
            <Route path="/farmers" element={<Farmers />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/ai" element={<AISummary />} />
            <Route
              path="/login"
              element={<LoginPage setIsLoggedIn={setIsLoggedIn} />}
            />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default App;