const ProductCard = ({ name, price }) => {
  return (
    <div className="bg-white shadow-md rounded p-4 border">
      <h2 className="text-xl font-bold hover:text-green-600 transition duration-300">
        {name}
      </h2>

      <p className="text-green-600 mt-2">
        ₹{price}/kg
      </p>
    </div>
  );
};

export default ProductCard;