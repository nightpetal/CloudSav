import "dotenv/config";
import express from "express";
import { connectDB } from "./config/db";
import User from "./db/schema/users.schema";

const app = express();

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

// User.create({ email: "admin@gmail.com", passwordHash: "gvhbnjmk" });
