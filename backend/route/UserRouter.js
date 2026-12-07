import express from "express";
import { summarizeTask } from "../controller/aiController.js";
import aiRateLimiter from "../middleware/aiRateLimiter.js";

import {
  registerUser,
  loginUser,
  getProfile,
} from "../controller/UserController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
  "/register",
  registerUser
);

router.post(
  "/login",
  loginUser
);

router.get(
  "/profile",
  authMiddleware,
  getProfile
);

router.post(
  "/summarize",
  aiRateLimiter,
  summarizeTask
);
export default router;