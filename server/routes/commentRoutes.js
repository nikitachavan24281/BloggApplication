
import express from "express";
import protect from "../middleware/authMiddleware.js";
import { approveComment } from "../controllers/commentController.js";
import {
  addComment,
  getAllComments,
  getCommentsByBlog,
  deleteComment,
} from "../controllers/commentController.js";

const router = express.Router();

//
router.get("/all",protect, getAllComments);

// Add Comment
router.post("/:blogId", protect,addComment);

// Get All Comments of a Blog
router.get("/:blogId", getCommentsByBlog);

//approved comment
router.put("/approve/:id", approveComment);

// Delete Comment
router.delete("/:id", deleteComment);

export default router;