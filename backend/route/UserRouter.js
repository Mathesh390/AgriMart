import express from "express";
import { summarizeTask } from "../controller/aiController.js";
import aiRateLimiter from "../middleware/aiRateLimiter.js";

import {
  registerUser,
  loginUser,
  getProfile,
  logoutUser,
  getFarmers,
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

router.post(
  "/logout",
  logoutUser
);

router.get(
  "/profile",
  authMiddleware,
  getProfile
);

router.get(
  "/farmers",
  authMiddleware,
  getFarmers
);

router.post(
  "/summarize",
  aiRateLimiter,
  summarizeTask
);
export default router;