import { useEffect, useState } from "react";
import { Routes, Route, Navigate, Link } from "react-router-dom";
import axios from "axios";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";

import DashBoard from "./pages/DashBoard";
import AISummary from "./pages/AISummary";
import FarmerSummary from "./pages/FarmerSummary";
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
  const [user, setUser] = useState(null);
  const [authChecking, setAuthChecking] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
        const res = await axios.get(`${API_URL}/api/users/profile`, {
          withCredentials: true,
        });
        if (res.data) {
          setUser(res.data);
          setIsLoggedIn(true);
        }
      } catch {
        setIsLoggedIn(false);
        setUser(null);
      } finally {
        setAuthChecking(false);
      }
    };

    checkAuth();
  }, [isLoggedIn]);

  if (authChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 text-gray-600 text-sm">
        Loading AgriMart...
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <Routes>
        <Route path="/" element={<LoginPage setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/login" element={<LoginPage setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar setIsLoggedIn={setIsLoggedIn} user={user} />

      <div className="flex flex-1">
        <Sidebar user={user} />

        <main className="flex-1 p-6 overflow-x-hidden">
          <Routes>
            <Route path="/" element={<DashBoard />} />
            <Route path="/products" element={<Product user={user} />} />
            <Route path="/farmers" element={<Farmers />} />
            <Route path="/orders" element={<Orders user={user} />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/farmer-summary" element={<FarmerSummary />} />
            <Route path="/ai" element={<AISummary />} />
            <Route
              path="/login"
              element={<LoginPage setIsLoggedIn={setIsLoggedIn} />}
            />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>

      <Footer />
    </div>
  );
}

export default App;