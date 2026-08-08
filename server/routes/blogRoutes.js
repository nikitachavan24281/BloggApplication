import express from "express";
import { createBlog, getAllBlogs, deleteBlog, getBlogById, updateBlog, getSingleBlog, increaseViews, likeBlog } from "../controllers/blogController.js";
import protect from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.post(
  "/create",
  protect,
  upload.single("thumbnail"),
  createBlog
);
router.get("/all", protect, getAllBlogs);
router.get("/view/:id", getSingleBlog);
router.get("/:id", protect, getBlogById);
router.put(
  "/:id",
  protect,
  upload.single("thumbnail"),
  updateBlog
);
router.put("/view/:id", increaseViews);
router.put("/like/:id", likeBlog);
router.delete("/:id", protect, deleteBlog);


export default router;