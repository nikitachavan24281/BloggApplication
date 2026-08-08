import express from "express";
import {
  getUserDashboard,
  getMyBlogs,
  getMyComments,
} from "../controllers/userController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/dashboard", protect, getUserDashboard);

router.get("/blogs", protect, getMyBlogs);

router.get("/comments", protect, getMyComments);

export default router;