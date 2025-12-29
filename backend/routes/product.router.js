import express from "express";
import {
  getAllProducts,
  getProductById,
  addProduct,deleteProduct
} from "../controllers/product.controller.js";

const router = express.Router();

// GET all products
router.get("/", getAllProducts);

// GET single product
router.get("/:id", getProductById);

// ADD product
router.post("/", addProduct);
router.delete("/:id", deleteProduct);


export default router;
