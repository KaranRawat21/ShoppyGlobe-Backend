import express from "express";
import {
  addToCart,
  decrementQuantity,
  getAllCartItems,
  incrementQuantity,
  removeAllCartItems,
  removeFromCart,
} from "../Controllers/cartController.js";
import validateToken from "../Middlewares/validateToken.js";

const router = express.Router();

// Get all items in the cart
router.get("/", validateToken, getAllCartItems);

// Add a product to the cart
router.post("/", validateToken, addToCart);

// Increment quantity of a specific cart item
router.put("/increment/:id", validateToken, incrementQuantity);

// Decrement quantity of a specific cart item
router.put("/decrement/:id", validateToken, decrementQuantity);

//Remove add products from cart
router.delete("/clear", validateToken, removeAllCartItems)

// Remove a specific item from the cart
router.delete("/:id", validateToken, removeFromCart);



export default router;
