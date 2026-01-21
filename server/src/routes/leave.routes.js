import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import { applyLeave } from "../controllers/leave.controller.js";

const router = express.Router();

router.post("/apply", authMiddleware, applyLeave);

export default router;
