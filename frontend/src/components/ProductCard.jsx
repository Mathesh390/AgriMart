import { useState } from "react";

const PLACEHOLDER_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='240' viewBox='0 0 400 240'%3E%3Crect width='400' height='240' fill='%23e5e7eb'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%236b7280' font-family='sans-serif' font-size='18'%3ENo Product Image%3C/text%3E%3C/svg%3E";

const ProductCard = ({
  product,
  deleteProduct,
  onEdit,
  onPurchase,
}) => {
  const [imgError, setImgError] = useState(false);
  const [buyQty, setBuyQty] = useState(1);

  if (!product) {
    return null;
  }

  const imageSrc =
    !imgError && product.imageUrl
      ? product.imageUrl
      : PLACEHOLDER_IMAGE;

  const inStock = Number(product.quantity) > 0;

  return (
    <div className="bg-white shadow-sm hover:shadow-md transition-shadow p-4 rounded-lg border flex flex-col justify-between">
      <div>
        <img
          src={imageSrc}
          alt={product.productName}
          onError={() => setImgError(true)}
          className="w-full h-48 object-cover rounded mb-3 bg-gray-100"
        />

        <div className="flex items-start justify-between gap-2">
          <h2 className="text-lg font-bold text-gray-800">
            {product.productName}
          </h2>
          <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">
            {product.category}
          </span>
        </div>

        <p className="text-xl font-bold text-green-700 mt-2">
          ₹{product.price} <span className="text-xs font-normal text-gray-500">/ kg</span>
        </p>

        <p className={`text-sm mt-1 ${inStock ? "text-gray-600" : "text-red-600 font-medium"}`}>
          {inStock ? `In Stock: ${product.quantity} kg` : "Out of Stock"}
        </p>

        <p className="text-xs text-gray-500 mt-2">
          Farmer: <span className="font-medium text-gray-700">{product.farmerName || "AgriMart Farmer"}</span>{" "}
          • {product.farmerLocation || "Tamil Nadu"}
        </p>
      </div>

      <div className="mt-4 space-y-2">
        {onPurchase && (
          <div className="flex items-center gap-2">
            <input
              type="number"
              min="1"
              max={product.quantity || 1}
              value={buyQty}
              disabled={!inStock}
              onChange={(e) => setBuyQty(Number(e.target.value))}
              className="border rounded px-2 py-1.5 w-20 text-sm"
            />
            <button
              type="button"
              disabled={!inStock}
              onClick={() => onPurchase(product, buyQty)}
              className="flex-1 bg-amber-400 hover:bg-amber-500 disabled:bg-gray-300 text-gray-900 font-semibold px-3 py-1.5 rounded text-sm"
            >
              Buy Now
            </button>
          </div>
        )}

        {(onEdit || deleteProduct) && (
          <div className="flex gap-2 pt-1 border-t">
            {onEdit && (
              <button
                type="button"
                onClick={() => onEdit(product)}
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm"
              >
                Edit
              </button>
            )}

            {deleteProduct && (
              <button
                type="button"
                onClick={() => deleteProduct(product._id)}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
              >
                Delete
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
