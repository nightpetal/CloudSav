import mongoose from "mongoose";

const connectDB = async (): Promise<void> => {
  try {
    const uri = process.env.MONGO_URI as string;
    if (uri == null || uri === "") {
      throw new Error("Connection string is null, undefined, or empty");
    }
    await mongoose.connect(uri);
  } catch (error) {
    console.error(error);
  }
};

export { connectDB };
