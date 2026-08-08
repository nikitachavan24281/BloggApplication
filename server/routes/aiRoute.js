import express from "express";
import { generateBlog, improveContent,checkGrammar } from "../controllers/aiController.js";

const router = express.Router();

router.post("/generate-blog", generateBlog);
router.post("/improve-content", improveContent);
router.post("/check-grammar", checkGrammar);

export default router;