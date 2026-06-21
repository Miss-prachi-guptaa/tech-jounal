import express from "express";
import {
  register,
  login,
  logout,
  getProfile,
  updateProfile,
  updatePassword,
} from "../controllers/authController.js";
import { protect } from "../middleware/auth.js";
import { registerValidation, loginValidation } from "../middleware/validators.js";

const router = express.Router();

router.post("/register", registerValidation, register);
router.post("/login", loginValidation, login);
router.post("/logout", protect, logout);

router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);
router.put("/profile/password", protect, updatePassword);

export default router;
