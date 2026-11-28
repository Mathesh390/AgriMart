import { useState, useEffect } from "react";
import ProductForm from "./ProductForm";
import ProductCard from "./ProductCard";

const Product = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    document.title = `Products : ${products.length}`;
  }, [products]);

  const addProduct = (product) => {
    setProducts((prev) => [...prev, product]);
  };

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-4">
        Product Count : {products.length}
      </h1>

      <ProductForm addProduct={addProduct} />

      <div className="grid md:grid-cols-3 gap-4 mt-6">
        {products.map((product, index) => (
          <ProductCard
            key={index}
            productName={product.productName}
            category={product.category}
            price={product.price}
            quantity={product.quantity}
          />
        ))}
      </div>
    </div>
  );
};

export default Product;