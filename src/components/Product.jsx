import { useEffect, useState } from "react";
import api from "../api/api";
import ProductForm from "./ProductForm";
import ProductCard from "./ProductCard";

function Product() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");

  const getProducts = async () => {
    try {
      setError("");

      const response = await api.get("/");

      setProducts(response.data);
    } catch (error) {
      console.log(error);

      setError("Unable to load products");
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
      } catch (error) {
        console.log(error);

        if (active) {
          setError("Unable to load products");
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

      const formData = new FormData();

      formData.append("productName", data.productName);
      formData.append("category", data.category);
      formData.append("price", data.price);
      formData.append("quantity", data.quantity);
      formData.append("image", data.image[0]);

      await api.post("/", formData);

      getProducts();
    } catch (error) {
      console.log(error);

      setError("Unable to add product");
    }
  };

  const deleteProduct = async (id) => {
    try {
      await api.delete(`/${id}`);

      getProducts();
    } catch (error) {
      console.log(error);

      setError("Unable to delete product");
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">
        Product Count : {products.length}
      </h1>

      {error && (
        <p className="text-red-500 mb-4">
          {error}
        </p>
      )}

      <div className="max-w-md mb-6">
        <ProductForm addProduct={addProduct} />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {products.map((product) => (
          <ProductCard
            key={product._id}
            product={product}
            deleteProduct={deleteProduct}
          />
        ))}
      </div>
    </div>
  );
}

export default Product;