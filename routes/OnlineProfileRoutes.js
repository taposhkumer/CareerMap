import express from "express";
import { upsertUserProfile, getUserProfile, getAISuggestions } from "../controllers/OnlineProfileController.js";
import userAuth  from "../middleware/userAuth.js";

const router = express.Router();

router.post("/profile",userAuth, upsertUserProfile);
router.get("/getProfile",userAuth, getUserProfile);
router.get("/ai-suggestions",userAuth,getAISuggestions);

export default router;
