import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import { submitTest } from "../controllers/test.controller.js";

const router = express.Router();

router.post("/submit", authMiddleware, submitTest);

export default router;
