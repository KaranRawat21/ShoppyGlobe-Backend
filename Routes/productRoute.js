import express from "express";
import { getAllProducts, getProductData } from "../Controllers/productController.js";

const router = express.Router();

// Get all products
router.get("/", getAllProducts);

// Get product by ID
router.get("/:id", getProductData);

export default router;
