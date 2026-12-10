import { useEffect, useState } from "react";
import axios from "axios";

const STATUS_STEPS = [
  "Order Placed",
  "Packed",
  "Ready for Delivery",
  "Delivered",
];

function Orders({ user }) {
  const isFarmer = user?.role === "farmer" || user?.role === "admin";
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadOrders = async () => {
    try {
      setError("");
      const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
      const res = await axios.get(`${API_URL}/api/orders`, {
        withCredentials: true,
      });
      setOrders(res.data || []);
    } catch (err) {
      console.log(err);
      setError("Unable to load orders.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const updateStatus = async (orderId, newStatus) => {
    try {
      setError("");
      const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
      await axios.put(
        `${API_URL}/api/orders/${orderId}/status`,
        { status: newStatus },
        { withCredentials: true }
      );
      setOrders((prev) =>
        prev.map((order) =>
          order._id === orderId ? { ...order, status: newStatus } : order
        )
      );
    } catch (err) {
      console.log(err);
      setError(err.response?.data?.message || "Unable to update status.");
    }
  };

  const getStatusBadge = (status) => {
    if (status === "Delivered") return "bg-green-100 text-green-700";
    if (status === "Ready for Delivery") return "bg-blue-100 text-blue-700";
    if (status === "Packed") return "bg-amber-100 text-amber-700";
    return "bg-gray-100 text-gray-700";
  };

  return (
    <div className="p-4 space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          {isFarmer ? "Incoming Customer Orders" : "My Orders & Tracking"} ({orders.length})
        </h1>
        <p className="text-sm text-gray-500">
          {isFarmer
            ? "View customer orders by district and update delivery status"
            : "Track your placed orders step by step"}
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded text-sm">
          {error}
        </div>
      )}

      {loading ? (
        <div className="bg-white p-6 rounded-lg border text-gray-500">
          Loading orders...
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-white p-6 rounded-lg border text-gray-500">
          No orders placed yet.
        </div>
      ) : isFarmer ? (
        <div className="bg-white rounded-lg border overflow-x-auto shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 border-b text-sm text-gray-700">
                <th className="p-3">Customer</th>
                <th className="p-3">District</th>
                <th className="p-3">Product</th>
                <th className="p-3">Qty</th>
                <th className="p-3">Total</th>
                <th className="p-3">Status</th>
                <th className="p-3">Update Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id} className="border-b text-sm">
                  <td className="p-3 font-medium">{order.customerName}</td>
                  <td className="p-3">{order.customerDistrict || "Tamil Nadu"}</td>
                  <td className="p-3">{order.productName}</td>
                  <td className="p-3">{order.quantity} kg</td>
                  <td className="p-3 font-semibold">₹{order.totalPrice}</td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${getStatusBadge(
                        order.status
                      )}`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="p-3">
                    <select
                      value={order.status}
                      onChange={(e) => updateStatus(order._id, e.target.value)}
                      className="border rounded px-2 py-1 text-xs bg-white"
                    >
                      {STATUS_STEPS.map((step) => (
                        <option key={step} value={step}>
                          {step}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const currentIndex = STATUS_STEPS.indexOf(order.status);
            return (
              <div
                key={order._id}
                className="bg-white p-5 rounded-lg border shadow-sm space-y-4"
              >
                <div className="flex flex-wrap justify-between items-center gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">
                      {order.productName} ({order.quantity} kg)
                    </h3>
                    <p className="text-xs text-gray-500">
                      Farmer: {order.farmerName} • Delivery District:{" "}
                      {order.customerDistrict || "Tamil Nadu"}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-emerald-700">
                      ₹{order.totalPrice}
                    </p>
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded text-xs font-medium ${getStatusBadge(
                        order.status
                      )}`}
                    >
                      {order.status}
                    </span>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase mb-2">
                    Track My Order
                  </p>
                  <div className="grid grid-cols-4 gap-2">
                    {STATUS_STEPS.map((step, idx) => {
                      const active = idx <= currentIndex;
                      return (
                        <div
                          key={step}
                          className={`text-center p-2 rounded text-xs font-medium border ${
                            active
                              ? "bg-emerald-600 text-white border-emerald-600"
                              : "bg-gray-50 text-gray-400 border-gray-200"
                          }`}
                        >
                          {step}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Orders;
