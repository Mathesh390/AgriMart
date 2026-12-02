import express from "express";
import cors from "cors";
import ProductRouter from "./route/ProductRouter.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/products", ProductRouter);

app.use(errorHandler);

export default app;