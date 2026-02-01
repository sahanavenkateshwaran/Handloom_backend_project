import { Router } from "express";
import {
  register,
  login,
  updateUser,
  deleteUser
} from "../Controller/authController.js";
import protect from "../Middleware/authMiddleware.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.put("/update", protect, updateUser);
router.delete("/delete", protect, deleteUser);

export default router;
