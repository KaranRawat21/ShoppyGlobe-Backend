import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, { dbName: "ShoppyGlobe" });

    console.log("Connected to database...");

  } catch (err) {
    console.error("Database connection failed:", err.message);
    process.exit(1); //kill the server if Database connection failed
  }
}

export default connectDB;