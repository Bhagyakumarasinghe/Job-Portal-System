import express from "express";
import {
  createJob,
  deleteJob,
  getJobApplicants,
  getJobById,
  getJobs,
  getMyPostedJobs,
  updateJob
} from "../controllers/jobController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { authorizeRoles } from "../middlewares/roleMiddleware.js";

const router = express.Router();

router.get("/", getJobs);
router.get("/recruiter/my-posts", protect, authorizeRoles("recruiter", "admin"), getMyPostedJobs);

router.post("/", protect, authorizeRoles("recruiter", "admin"), createJob);
router.put("/:id", protect, authorizeRoles("recruiter", "admin"), updateJob);
router.delete("/:id", protect, authorizeRoles("recruiter", "admin"), deleteJob);

router.get("/:id/applicants", protect, authorizeRoles("recruiter", "admin"), getJobApplicants);
router.get("/:id", getJobById);

export default router;
