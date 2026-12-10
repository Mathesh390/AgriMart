import { useState } from "react";
import api from "../api/api";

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