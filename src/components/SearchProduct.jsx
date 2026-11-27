import { useState } from "react";

const SearchProduct = () => {
  const [product, setProduct] = useState("");

  return (
    <div className="bg-white shadow-md p-4 rounded">

      <h2 className="font-bold bg-gray-200 p-2">
        Search Product
      </h2>

      <input
        type="text"
        placeholder="Enter Product Name"
        className="border p-2 w-full mt-3"
        value={product}
        onChange={(e) => setProduct(e.target.value)}
      />

      <p className="mt-3">
        Product: {product}
      </p>

    </div>
  );
};

export default SearchProduct;