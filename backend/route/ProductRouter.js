import express from "express";

import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controller/ProductController.js";

import validateSchema from "../middleware/validateSchema.js";

const router = express.Router();

router.get("/", getProducts);

router.post(
  "/",
  validateSchema,
  createProduct
);

router.put(
  "/:id",
  validateSchema,
  updateProduct
);

router.delete(
  "/:id",
  deleteProduct
);

export default router;