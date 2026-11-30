import React, { useState } from "react";
import axios from "axios";

const allowedDomain = "https://jsonplaceholder.typicode.com";

const api = axios.create({
  baseURL: allowedDomain,
});

api.interceptors.request.use((config) => {
  const url = new URL(config.url, config.baseURL);

  if (url.origin !== allowedDomain) {
    throw new Error("Request to unallowed domain");
  }

  return config;
});

function Product() {
  const [products, setProducts] = useState([]);

  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");

  const [editId, setEditId] = useState(null);

  const getProducts = async () => {
    try {
      const response = await api.get("/users");

      const formattedProducts = response.data.map((item) => ({
        id: item.id,
        productName: item.name,
        category: "Vegetable",
        price: 50,
        quantity: 100,
      }));

      setProducts(formattedProducts);
    } catch (error) {
      console.log(error);
    }
  };

  const addProduct = async () => {
    try {
      const response = await api.post("/users", {
        productName,
        category,
        price,
        quantity,
      });

      const newProduct = {
        id: Date.now(),
        productName,
        category,
        price,
        quantity,
      };

      setProducts([...products, newProduct]);

      setProductName("");
      setCategory("");
      setPrice("");
      setQuantity("");
    } catch (error) {
      console.log(error);
    }
  };

  const editProduct = (product) => {
    setEditId(product.id);

    setProductName(product.productName);
    setCategory(product.category);
    setPrice(product.price);
    setQuantity(product.quantity);
  };

  const updateProduct = async () => {
    try {
      await api.put(`/users/${editId}`, {
        productName,
        category,
        price,
        quantity,
      });

      const updatedProducts = products.map((p) =>
        p.id === editId
          ? {
              ...p,
              productName,
              category,
              price,
              quantity,
            }
          : p
      );

      setProducts(updatedProducts);

      setEditId(null);

      setProductName("");
      setCategory("");
      setPrice("");
      setQuantity("");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="p-4">

      <h1 className="text-2xl font-bold mb-4">
        Product Count: {products.length}
      </h1>

      <button
        onClick={getProducts}
        className="bg-green-600 text-white px-4 py-2 rounded mb-4"
      >
        Get Products
      </button>

      <div className="space-y-2 max-w-md">

        <input
          type="text"
          placeholder="Product Name"
          value={productName}
          onChange={(e) =>
            setProductName(e.target.value)
          }
          className="border p-2 w-full"
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
          className="border p-2 w-full"
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) =>
            setPrice(e.target.value)
          }
          className="border p-2 w-full"
        />

        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) =>
            setQuantity(e.target.value)
          }
          className="border p-2 w-full"
        />

        {editId ? (
          <button
            onClick={updateProduct}
            className="bg-yellow-500 text-white px-4 py-2 rounded"
          >
            Update Product
          </button>
        ) : (
          <button
            onClick={addProduct}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Add Product
          </button>
        )}
      </div>

      <div className="mt-6 grid md:grid-cols-2 gap-4">

        {products.map((product) => (

          <div
            key={product.id}
            className="border p-4 rounded shadow bg-white"
          >

            <h2 className="font-bold text-lg">
              {product.productName}
            </h2>

            <p>
              Category: {product.category}
            </p>

            <p>
              Price: ₹{product.price}
            </p>

            <p>
              Quantity: {product.quantity} kg
            </p>

            <button
              onClick={() => editProduct(product)}
              className="bg-orange-500 text-white px-3 py-1 rounded mt-2"
            >
              Edit
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Product;