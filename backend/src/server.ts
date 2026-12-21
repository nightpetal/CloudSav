import "dotenv/config";
import express from "express";
import { connectDB } from "./config/db";
import userRoutes from "./modules/users/user.routes";
import authRoutes from "./modules/auth/auth.routes";

const app = express();

app.use(express.json());
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);

const startServer = async () => {
  try {
    await connectDB();

    app.listen(3000, () => {
      console.log("Server Running");
    });
  } catch (error) {
    console.error(error);
  }
};

startServer();
