const ProductCard = ({
  product,
  deleteProduct,
}) => {
  if (!product) {
    return null;
  }

  return (
    <div className="bg-white shadow-md p-4 rounded border">
      {product.imageUrl && (
        <img
          src={product.imageUrl}
          alt={product.productName}
          className="w-full h-40 object-cover rounded mb-3"
        />
      )}

      <h2 className="text-xl font-bold text-green-600">
        {product.productName}
      </h2>

      <p className="mt-2">
        Category: {product.category}
      </p>

      <p className="mt-2">
        Price: ₹{product.price}
      </p>

      <p className="mt-2">
        Quantity: {product.quantity} kg
      </p>

      <button
        onClick={() =>
          deleteProduct(product._id)
        }
        className="bg-red-500 text-white px-3 py-1 rounded mt-3"
      >
        Delete
      </button>
    </div>
  );
};

export default ProductCard;