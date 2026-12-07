import express from "express";
import cors from "cors";
import ProductRouter from "./route/ProductRouter.js";
import errorHandler from "./middleware/errorHandler.js";
import cookieParser from "cookie-parser";
import UserRouter from "./route/UserRouter.js";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

app.use("/api/products", ProductRouter);
app.use("/api/users", UserRouter);

app.use(errorHandler);

export default app;