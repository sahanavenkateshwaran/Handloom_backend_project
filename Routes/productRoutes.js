import { Router } from "express";
import {
  addProduct,
  getAllProducts,
  deleteProduct
} from "../Controller/productController.js";
import protect from "../Middleware/authMiddleware.js";

const router = Router();

router.post("/add", protect, addProduct);
router.get("/", getAllProducts);
router.delete("/:id", protect, deleteProduct);

export default router;
