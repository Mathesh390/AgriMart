import axios from "axios";
import { useState } from "react";

const allowedDomain =
  "https://jsonplaceholder.typicode.com";

const api = axios.create({
  baseURL: allowedDomain,
});

api.interceptors.request.use((config) => {

  const url = new URL(
    config.url,
    config.baseURL
  );

  if (url.origin !== allowedDomain) {
    throw new Error(
      "Request to unallowed domain"
    );
  }

  return config;
});

function ProductApi() {

  const [products, setProducts] = useState([]);

  const getProducts = async () => {

    try {

      const response =
        await api.get("/users");

      setProducts(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  return (
    <div className="mt-6">

      <button
        className="bg-blue-500 text-white px-4 py-2 rounded"
        onClick={getProducts}
      >
        Get Products From API
      </button>

      <div className="grid md:grid-cols-2 gap-4 mt-5">

        {products.map((product) => (

          <div
            key={product.id}
            className="bg-white p-4 shadow rounded"
          >

            <h2 className="font-bold">
              {product.name}
            </h2>

            <p>
              {product.email}
            </p>

            <p>
              {product.phone}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}

export default ProductApi;