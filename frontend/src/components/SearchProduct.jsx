import { useEffect, useState } from "react";
import api from "../api/api";

const SearchProduct = () => {
  const [query, setQuery] = useState("");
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

  const filteredProducts = products.filter((item) =>
    item.productName?.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="bg-white shadow-md p-4 rounded">
      <h2 className="font-bold bg-gray-200 p-2">
        Search Product
      </h2>

      <input
        type="text"
        placeholder="Enter Product Name"
        className="border p-2 w-full mt-3 rounded"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <div className="mt-3 space-y-2 max-h-48 overflow-y-auto">
        {filteredProducts.length === 0 ? (
          <p className="text-sm text-gray-500">No matching products found.</p>
        ) : (
          filteredProducts.map((item) => (
            <div
              key={item._id}
              className="flex justify-between items-center border-b pb-1 text-sm"
            >
              <span className="font-medium">{item.productName}</span>
              <span className="text-gray-600">
                ₹{item.price} • {item.quantity} kg
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SearchProduct;
