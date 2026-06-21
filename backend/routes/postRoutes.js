import express from "express";
import {
  getPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  getMyPosts,
} from "../controllers/postController.js";
import { protect } from "../middleware/auth.js";
import { postValidation } from "../middleware/validators.js";

const router = express.Router();

// Specific route before /:id to avoid "me" being parsed as an id
router.get("/me/all", protect, getMyPosts);

router.route("/").get(getPosts).post(protect, postValidation, createPost);

router
  .route("/:id")
  .get(getPostById)
  .put(protect, postValidation, updatePost)
  .delete(protect, deletePost);

export default router;
