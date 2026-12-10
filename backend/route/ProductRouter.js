import express from "express";

import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  purchaseProduct,
} from "../controller/ProductController.js";

import validateSchema from "../middleware/validateSchema.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import upload from "../middleware/upload.js";

const router = express.Router();

router.get(
  "/",
  authMiddleware,
  roleMiddleware("admin", "member", "farmer", "customer"),
  getProducts
);

router.post(
  "/",
  authMiddleware,
  roleMiddleware("admin", "farmer"),
  upload.single("image"),
  validateSchema,
  createProduct
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("admin", "farmer"),
  upload.single("image"),
  validateSchema,
  updateProduct
);

router.post(
  "/:id/purchase",
  authMiddleware,
  roleMiddleware("admin", "farmer", "customer", "member"),
  purchaseProduct
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin", "farmer"),
  deleteProduct
);

export default router;