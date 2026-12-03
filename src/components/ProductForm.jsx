import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import productSchema from "../lib/productSchema";

const ProductForm = ({ addProduct }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(productSchema),
  });

  const submit = (data) => {
    addProduct(data);

    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(submit)}
      className="space-y-4"
    >
      <input
        {...register("productName")}
        placeholder="Product Name"
        className="border p-2 w-full"
      />

      <p className="text-red-500">
        {errors.productName?.message}
      </p>

      <input
        {...register("category")}
        placeholder="Category"
        className="border p-2 w-full"
      />

      <p className="text-red-500">
        {errors.category?.message}
      </p>

      <input
        {...register("price")}
        type="number"
        placeholder="Price"
        className="border p-2 w-full"
      />

      <p className="text-red-500">
        {errors.price?.message}
      </p>

      <input
        {...register("quantity")}
        type="number"
        placeholder="Quantity"
        className="border p-2 w-full"
      />

      <p className="text-red-500">
        {errors.quantity?.message}
      </p>

      <input
        type="file"
        accept=".jpg,.jpeg,.png"
        {...register("image")}
        className="border p-2 w-full"
      />

      <button
        type="submit"
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Add Product
      </button>
    </form>
  );
};

export default ProductForm;