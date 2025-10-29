import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./Config/db.js";
import userRoutes from "./Routes/authRoute.js";
import productRoutes from "./Routes/productRoute.js";
import cartRoutes from "./Routes/cartRoute.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

//Middleware
app.use(cors()); // allow frontend access
app.use(express.json()); //parse Json body

connectDB(); //connecting with database


//Route
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);


//Starting the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})

