import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import productSchema from "../lib/productSchema";

const ProductForm = ({
  addProduct,
  editingProduct,
  updateProduct,
  cancelEdit,
}) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(productSchema),
  });

  useEffect(() => {
    if (editingProduct) {
      reset({
        productName: editingProduct.productName || "",
        category: editingProduct.category || "",
        price: editingProduct.price || "",
        quantity: editingProduct.quantity || "",
      });
    } else {
      reset({
        productName: "",
        category: "",
        price: "",
        quantity: "",
      });
    }
  }, [editingProduct, reset]);

  const submit = (data) => {
    const payload = { ...data, imageFile: selectedFile };
    if (editingProduct) {
      updateProduct(editingProduct._id, payload);
    } else {
      addProduct(payload);
    }

    setSelectedFile(null);
    reset({
      productName: "",
      category: "",
      price: "",
      quantity: "",
    });
  };

  return (
    <form
      onSubmit={handleSubmit(submit)}
      className="space-y-4 bg-white p-4 rounded border"
    >
      <h2 className="text-lg font-bold">
        {editingProduct ? "Edit Product" : "Add New Product"}
      </h2>

      <input
        {...register("productName")}
        placeholder="Product Name"
        className="border p-2 w-full rounded"
      />

      <p className="text-red-500 text-sm">
        {errors.productName?.message}
      </p>

      <select
        {...register("category")}
        className="border p-2 w-full rounded bg-white"
      >
        <option value="">Select Category</option>
        <option value="Vegetable">Vegetable</option>
        <option value="Fruit">Fruit</option>
        <option value="Grain">Grain</option>
        <option value="Spice">Spice</option>
        <option value="Organic">Organic</option>
      </select>

      <p className="text-red-500 text-sm">
        {errors.category?.message}
      </p>

      <input
        {...register("price")}
        type="number"
        min="1"
        step="1"
        placeholder="Price"
        className="border p-2 w-full rounded"
      />

      <p className="text-red-500 text-sm">
        {errors.price?.message}
      </p>

      <input
        {...register("quantity")}
        type="number"
        min="1"
        step="1"
        placeholder="Quantity"
        className="border p-2 w-full rounded"
      />

      <p className="text-red-500 text-sm">
        {errors.quantity?.message}
      </p>

      <div>
        <input
          type="file"
          accept=".jpg,.jpeg,.png"
          onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
          className="border p-2 w-full rounded"
        />
        {editingProduct && (
          <p className="text-xs text-gray-500 mt-1">
            Leave empty to keep the current image
          </p>
        )}
      </div>

      <div className="flex gap-2">
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          {editingProduct ? "Update Product" : "Add Product"}
        </button>

        {editingProduct && (
          <button
            type="button"
            onClick={cancelEdit}
            className="bg-gray-400 text-white px-4 py-2 rounded"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default ProductForm;
