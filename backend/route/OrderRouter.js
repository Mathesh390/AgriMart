import express from "express";
import {
  createOrder,
  getOrders,
  updateOrderStatus,
} from "../controller/OrderController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/", authMiddleware, getOrders);
router.post("/", authMiddleware, roleMiddleware("customer", "member"), createOrder);
router.put(
  "/:id/status",
  authMiddleware,
  roleMiddleware("farmer", "admin"),
  updateOrderStatus
);

export default router;
