import { useEffect, useState } from "react";
import axios from "axios";

function FarmerSummary() {
  const [monthlyData, setMonthlyData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadSummary = async () => {
      try {
        setError("");
        const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
        const res = await axios.get(`${API_URL}/api/orders`, {
          withCredentials: true,
        });
        const orders = res.data || [];

        const grouped = {};
        orders.forEach((order) => {
          const date = order.createdAt ? new Date(order.createdAt) : new Date();
          const monthLabel = date.toLocaleString("en-US", {
            month: "long",
            year: "numeric",
          });

          if (!grouped[monthLabel]) {
            grouped[monthLabel] = {
              month: monthLabel,
              orderCount: 0,
              totalRevenue: 0,
            };
          }

          grouped[monthLabel].orderCount += 1;
          grouped[monthLabel].totalRevenue += Number(order.totalPrice || 0);
        });

        setMonthlyData(Object.values(grouped));
      } catch (err) {
        console.log(err);
        setError("Unable to load monthly summary.");
      } finally {
        setLoading(false);
      }
    };

    loadSummary();
  }, []);

  return (
    <div className="p-4 space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Farmer Monthly Summary
        </h1>
        <p className="text-sm text-gray-500">
          Monthly order count and revenue earned
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded text-sm">
          {error}
        </div>
      )}

      {loading ? (
        <div className="bg-white p-6 rounded-lg border text-gray-500">
          Loading summary...
        </div>
      ) : monthlyData.length === 0 ? (
        <div className="bg-white p-6 rounded-lg border text-gray-500">
          No orders recorded yet. Monthly summary will appear once customers place orders.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {monthlyData.map((item) => (
            <div
              key={item.month}
              className="bg-white p-5 rounded-lg border border-l-4 border-l-emerald-600 shadow-sm space-y-2"
            >
              <h2 className="text-lg font-bold text-gray-800">{item.month}</h2>
              <p className="text-sm text-gray-600">
                Total Orders:{" "}
                <span className="font-semibold text-gray-900">
                  {item.orderCount}
                </span>
              </p>
              <p className="text-sm text-gray-600">
                Total Revenue:{" "}
                <span className="font-bold text-emerald-700">
                  ₹{item.totalRevenue}
                </span>
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FarmerSummary;
