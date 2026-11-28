const ProductCard = ({
  productName,
  category,
  price,
  quantity,
}) => {
  return (
    <div className="bg-white shadow-md p-4 rounded border">
      <h2 className="text-xl font-bold text-green-600">
        {productName}
      </h2>

      <p className="mt-2">
        Category: {category}
      </p>

      <p className="mt-2">
        Price: ₹{price}
      </p>

      <p className="mt-2">
        Quantity: {quantity} kg
      </p>
    </div>
  );
};

export default ProductCard;