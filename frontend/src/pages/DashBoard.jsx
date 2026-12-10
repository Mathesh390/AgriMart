import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";
import ProductCard from "../components/ProductCard";

const DashBoard = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const res = await api.get("/");
        setProducts(res.data || []);
      } catch (err) {
        console.log(err);
      }
    };

    loadProducts();
  }, []);

  const featuredProducts = products.slice(0, 6);
  const totalStock = products.reduce(
    (sum, item) => sum + Number(item.quantity || 0),
    0
  );
  const categoriesCount = new Set(products.map((p) => p.category)).size;

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-emerald-600 to-green-700 text-white rounded-xl p-6 flex flex-wrap items-center justify-between gap-4 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold">Welcome to AgriMart</h1>
          <p className="text-emerald-100 text-sm mt-1">
            Direct Farmer-to-Customer Marketplace • Fresh produce, fair prices
          </p>
        </div>

        <div className="flex gap-2">
          <Link
            to="/products"
            className="bg-white text-emerald-700 hover:bg-emerald-50 px-4 py-2 rounded-md text-sm font-semibold"
          >
            Browse Store
          </Link>
          <Link
            to="/ai"
            className="bg-emerald-800 hover:bg-emerald-900 text-white px-4 py-2 rounded-md text-sm font-medium"
          >
            AI Assistant
          </Link>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg border border-l-4 border-l-emerald-500 shadow-sm">
          <p className="text-xs text-gray-500 uppercase font-semibold">
            Total Products
          </p>
          <p className="text-2xl font-bold text-gray-800 mt-1">
            {products.length}
          </p>
        </div>

        <div className="bg-white p-4 rounded-lg border border-l-4 border-l-blue-500 shadow-sm">
          <p className="text-xs text-gray-500 uppercase font-semibold">
            Available Stock
          </p>
          <p className="text-2xl font-bold text-gray-800 mt-1">
            {totalStock} kg
          </p>
        </div>

        <div className="bg-white p-4 rounded-lg border border-l-4 border-l-amber-500 shadow-sm">
          <p className="text-xs text-gray-500 uppercase font-semibold">
            Categories
          </p>
          <p className="text-2xl font-bold text-gray-800 mt-1">
            {categoriesCount}
          </p>
        </div>

        <div className="bg-white p-4 rounded-lg border border-l-4 border-l-purple-500 shadow-sm">
          <p className="text-xs text-gray-500 uppercase font-semibold">
            Active Farmers
          </p>
          <p className="text-2xl font-bold text-gray-800 mt-1">25</p>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-gray-800">
            Fresh Arrivals
          </h2>
          <Link
            to="/products"
            className="text-sm text-emerald-600 hover:underline font-medium"
          >
            View all products →
          </Link>
        </div>

        {featuredProducts.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="bg-white p-6 rounded-lg border text-center text-gray-500">
            Loading products...
          </div>
        )}
      </div>
    </div>
  );
};

export default DashBoard;
