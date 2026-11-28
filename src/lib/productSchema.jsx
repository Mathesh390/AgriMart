import { z } from "zod";

const productSchema = z.object({
  productName: z.string().min(3, "Enter Product Name"),
  category: z.string().min(2, "Enter Category"),
  price: z.coerce.number().min(1, "Price is required"),
  quantity: z.coerce.number().min(1, "Quantity is required"),
});

export default productSchema;