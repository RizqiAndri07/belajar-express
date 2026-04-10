import express from "express";
import "dotenv/config";
import UserRoutes from "./routes/user.routes";
const app = express();
app.use(express.json());
app.use("/api", UserRoutes);

app.get("/", (req, res) => {
  res.send("API is running");
});

app.listen(process.env.APP_PORT, () => {
  console.log(`Server Running in port ${process.env.APP_PORT}`);
});
