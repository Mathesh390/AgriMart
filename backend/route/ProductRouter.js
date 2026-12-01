import express from "express";
import {
  getProducts,
  addProduct,
} from "../controller/ProductController.js";
import validateSchema from "../middleware/validateSchema.js";

const router = express.Router();

router.get("/products", getProducts);
router.post("/products", validateSchema, addProduct);

export default router;
