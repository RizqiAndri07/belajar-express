import express from "express";
import productRoutes from "./routes/product.routes";
import authRoutes from "./routes/auth.routes";
import categoriesRoutes from "./routes/categories.routes";

const app = express();

app.use(express.json());
app.use("/products", productRoutes);
app.use("/auth", authRoutes);
app.use("/categories", categoriesRoutes);
export default app;
