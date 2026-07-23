import express from "express";
import { getPostsByCareer, createPost } from "../controllers/postControllers.js";
import userAuth from "../middleware/userAuth.js";

const router = express.Router();

// GET posts for a career
router.get("/:slug",getPostsByCareer);

// POST a new post for a career
router.post("/:slug",userAuth,createPost);

export default router;
