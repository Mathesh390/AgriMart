import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";

import ProductRouter from "./route/ProductRouter.js";
import UserRouter from "./route/UserRouter.js";
import OrderRouter from "./route/OrderRouter.js";
import errorHandler from "./middleware/errorHandler.js";

const normalizeOrigin = (origin) => {
  if (!origin || typeof origin !== "string") return null;
  return origin.trim().replace(/\/+$/, "");
};

const envOrigins = (process.env.CLIENT_URL || "")
  .split(",")
  .map(normalizeOrigin)
  .filter(Boolean);

export const allowedOrigins = Array.from(
  new Set(
    [
      "http://localhost:5173",
      "http://localhost:5174",
      "https://frontend-hazel-five-22.vercel.app",
      "https://pulse-work-ai-omega.vercel.app",
      "https://pulse-work-ai-git-main-mathesh390.vercel.app",
      ...envOrigins,
    ]
      .map(normalizeOrigin)
      .filter(Boolean)
  )
);

const app = express();
app.set("trust proxy", 1);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);

      const cleanOrigin = normalizeOrigin(origin);
      if (allowedOrigins.includes(cleanOrigin)) {
        return callback(null, true);
      }

      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());
app.use(helmet());

app.use("/api/products", ProductRouter);
app.use("/api/users", UserRouter);
app.use("/api/orders", OrderRouter);

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend is running",
  });
});

app.use(errorHandler);

export default app;