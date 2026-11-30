import { Router } from "express";
import {
  sendOtp,
  verifyOtp,
  getMyAttendance,
  scanAttendance,
} from "../controllers/attendanceController";
import { protect } from "../middleware/authMiddleware";

const router = Router();

router.post("/send-otp", protect, sendOtp);
router.post("/verify-otp", protect, verifyOtp);
router.post("/scan", protect, scanAttendance);
router.get("/my", protect, getMyAttendance);

export default router;
