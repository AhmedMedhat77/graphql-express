import mongoose from "mongoose";
import { config } from "../config/config";

export const connectDB = async () => {
  try {
    await mongoose.connect(config.dbUrl);
    console.log("Connected to MongoDB");
  } catch (error) {
    console.log(error);
  }
};
