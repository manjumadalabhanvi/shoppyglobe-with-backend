import express from "express";
import {
  addToCart,
  getUserCart,
  updateCartQuantity,
  removeFromCart,
  clearCart,
} from "../controllers/cart.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", authMiddleware, getUserCart);
router.post("/", authMiddleware, addToCart);
router.put("/:id", authMiddleware, updateCartQuantity);
router.delete("/:id", authMiddleware, removeFromCart);
router.delete("/", authMiddleware, clearCart);

export default router;
