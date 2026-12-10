import { useEffect, useState } from "react";
import axios from "axios";

function Farmers() {
  const [farmers, setFarmers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadFarmers = async () => {
      try {
        setError("");
        const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
        const res = await axios.get(`${API_URL}/api/users/farmers`, {
          withCredentials: true,
        });
        setFarmers(res.data || []);
      } catch (err) {
        console.log(err);
        setError("Unable to load farmers list.");
      } finally {
        setLoading(false);
      }
    };

    loadFarmers();
  }, []);

  return (
    <div className="p-4 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Registered Farmers ({farmers.length})
        </h1>
        <p className="text-sm text-gray-500">
          Direct farm sellers with their location and contact details
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded text-sm">
          {error}
        </div>
      )}

      {loading ? (
        <div className="bg-white p-6 rounded-lg border text-gray-500">
          Loading farmers...
        </div>
      ) : farmers.length === 0 ? (
        <div className="bg-white p-6 rounded-lg border text-gray-500">
          No farmers registered yet. Farmers can register using the Register page.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {farmers.map((farmer) => (
            <div
              key={farmer._id}
              className="bg-white p-5 rounded-lg border shadow-sm space-y-2"
            >
              <h3 className="text-lg font-bold text-emerald-700">
                {farmer.name}
              </h3>
              <p className="text-sm text-gray-600">
                <span className="font-medium text-gray-800">Location:</span>{" "}
                {farmer.location || "Not specified"}
              </p>
              <p className="text-sm text-gray-600">
                <span className="font-medium text-gray-800">Contact:</span>{" "}
                {farmer.contact || farmer.email}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Farmers;
