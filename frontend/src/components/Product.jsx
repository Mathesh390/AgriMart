import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import api from "../api/api";
import ProductForm from "./ProductForm";
import ProductCard from "./ProductCard";

function Product({ user }) {
  const navigate = useNavigate();
  const isFarmer = user?.role === "farmer" || user?.role === "admin";
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [editingProduct, setEditingProduct] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const getProducts = async () => {
    try {
      setError("");
      const response = await api.get("/");
      setProducts(response.data);
    } catch (err) {
      console.log(err);
      setError(err.response?.data?.message || "Unable to load products");
    }
  };

  useEffect(() => {
    let active = true;

    const loadInitialProducts = async () => {
      try {
        const response = await api.get("/");
        if (active) {
          setError("");
          setProducts(response.data);
        }
      } catch (err) {
        console.log(err);
        if (active) {
          setError(err.response?.data?.message || "Unable to load products");
        }
      }
    };

    loadInitialProducts();

    return () => {
      active = false;
    };
  }, []);

  const addProduct = async (data) => {
    try {
      setError("");
      setMessage("");

      const formData = new FormData();
      formData.append("productName", data.productName);
      formData.append("category", data.category);
      formData.append("price", data.price);
      formData.append("quantity", data.quantity);
      const imageFile = data.imageFile || (data.image && data.image[0]);
      if (imageFile) {
        formData.append("image", imageFile);
      }

      await api.post("/", formData);
      setMessage("Product added successfully!");
      setShowForm(false);
      getProducts();
    } catch (err) {
      console.log(err);
      setError(err.response?.data?.message || "Unable to add product");
    }
  };

  const updateProduct = async (id, data) => {
    try {
      setError("");
      setMessage("");

      const formData = new FormData();
      formData.append("productName", data.productName);
      formData.append("category", data.category);
      formData.append("price", data.price);
      formData.append("quantity", data.quantity);
      const imageFile = data.imageFile || (data.image && data.image[0]);
      if (imageFile) {
        formData.append("image", imageFile);
      }

      await api.put(`/${id}`, formData);
      setEditingProduct(null);
      setShowForm(false);
      setMessage("Product updated successfully!");
      getProducts();
    } catch (err) {
      console.log(err);
      setError(err.response?.data?.message || "Unable to update product");
    }
  };

  const deleteProduct = async (id) => {
    try {
      setError("");
      setMessage("");
      await api.delete(`/${id}`);
      setMessage("Product deleted.");
      getProducts();
    } catch (err) {
      console.log(err);
      setError(err.response?.data?.message || "Unable to delete product");
    }
  };

  const purchaseProduct = async (product, qty) => {
    try {
      setError("");
      setMessage("");

      if (!qty || qty < 1) {
        setError("Please enter a quantity of at least 1.");
        return;
      }

      const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
      await axios.post(
        `${API_URL}/api/orders`,
        {
          productId: product._id,
          quantity: qty,
        },
        { withCredentials: true }
      );

      navigate("/orders");
    } catch (err) {
      console.log(err);
      setError(err.response?.data?.message || "Unable to complete purchase");
    }
  };

  const handleEditClick = (product) => {
    setEditingProduct(product);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const categories = [
    "All",
    ...new Set(products.map((p) => p.category).filter(Boolean)),
  ];

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.productName
      ?.toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            AgriMart Store
          </h1>
          <p className="text-sm text-gray-500">
            Fresh farm products ({filteredProducts.length} shown)
          </p>
        </div>

        {isFarmer && (
          <button
            type="button"
            onClick={() => {
              setEditingProduct(null);
              setShowForm(!showForm);
            }}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-md text-sm font-medium"
          >
            {showForm ? "Close Form" : "+ Add Product"}
          </button>
        )}
      </div>

      {error && (
        <div className="bg-red-50 border border-red-300 text-red-700 px-4 py-2.5 rounded-md text-sm">
          {error}
        </div>
      )}

      {message && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 px-4 py-2.5 rounded-md text-sm">
          {message}
        </div>
      )}

      {isFarmer && showForm && (
        <div className="max-w-lg">
          <ProductForm
            addProduct={addProduct}
            editingProduct={editingProduct}
            updateProduct={updateProduct}
            cancelEdit={() => {
              setEditingProduct(null);
              setShowForm(false);
            }}
          />
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3 rounded-lg border">
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="border rounded-md px-3 py-1.5 text-sm w-full sm:w-64"
        />

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-md text-xs font-medium ${
                selectedCategory === cat
                  ? "bg-emerald-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="bg-white p-8 rounded-lg border text-center text-gray-500">
          No matching products found.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              deleteProduct={isFarmer ? deleteProduct : undefined}
              onEdit={isFarmer ? handleEditClick : undefined}
              onPurchase={isFarmer ? undefined : purchaseProduct}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Product;
