import express from "express";
import {  getJobs } from "../controllers/jobControllers.js";

const router = express.Router();

// GET /api/jobs?career=Data Scientist
router.get("/tech", getJobs);

export default router;
