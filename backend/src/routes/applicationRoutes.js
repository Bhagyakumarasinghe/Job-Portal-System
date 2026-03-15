import express from "express";
import {
  applyToJob,
  getMyApplications,
  updateApplicationStatus
} from "../controllers/applicationController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { authorizeRoles } from "../middlewares/roleMiddleware.js";
import uploadResume from "../middlewares/uploadMiddleware.js";

const router = express.Router();

router.post("/", protect, authorizeRoles("jobseeker"), uploadResume.single("resume"), applyToJob);
router.get("/me", protect, authorizeRoles("jobseeker"), getMyApplications);
router.patch("/:id/status", protect, authorizeRoles("recruiter", "admin"), updateApplicationStatus);

export default router;
