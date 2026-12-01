import React, { useEffect, useState } from "react";
import api from "../api/api";
import ProductForm from "./ProductForm";
import ProductCard from "./ProductCard";

function Product() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");

  const getProducts = async () => {
    try {
      setError("");
      const response = await api.get("/posts?_limit=3");
      const data = response.data.map((item, index) => ({
        id: item.id,
        productName: ["Tomato", "Onion", "Potato"][index],
        category: "Vegetable",
        price: [50, 70, 35][index],
        quantity: [100, 80, 120][index],
      }));
      setProducts(data);
    } catch (error) {
      setError("Unable to load products. Please try again.");
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  const addProduct = async (data) => {
    try {
      setError("");
      await api.post("/posts", data);
      setProducts((oldProducts) => [
        ...oldProducts,
        {
          id: Date.now(),
          productName: data.productName,
          category: data.category,
          price: data.price,
          quantity: data.quantity,
        },
      ]);
    } catch (error) {
      setError("Unable to add product. Please try again.");
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">
        Product Count: {products.length}
      </h1>

      {error && (
        <p className="text-red-600 mb-3">{error}</p>
      )}

      <div className="max-w-md mb-6">
        <ProductForm addProduct={addProduct} />
      </div>

      <div className="mt-6 grid md:grid-cols-2 gap-4">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            productName={product.productName}
            category={product.category}
            price={product.price}
            quantity={product.quantity}
          />
        ))}
      </div>
    </div>
  );
}

export default Product;