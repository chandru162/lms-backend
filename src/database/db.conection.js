import mongoose from "mongoose";
import env from "../utils/config.js";

const DB_URL = env.MONGODB_URI;

const DbConnection = async () => {
  try {
    await mongoose
      .connect(DB_URL)
      .then(() => {
        console.log("MongoDB Connected Successfully");
      })
      .catch((error) => {
        console.error("Error connecting to MongoDB:", error);
      });
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
};

export default DbConnection;
