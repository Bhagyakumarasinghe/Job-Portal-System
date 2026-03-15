import express from "express";
import {
  deleteJobAdmin,
  deleteUser,
  getAllJobsAdmin,
  getAllUsers,
  getSystemAnalytics,
  updateUserRole
} from "../controllers/adminController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { authorizeRoles } from "../middlewares/roleMiddleware.js";

const router = express.Router();

router.use(protect, authorizeRoles("admin"));

router.get("/users", getAllUsers);
router.patch("/users/:id/role", updateUserRole);
router.delete("/users/:id", deleteUser);

router.get("/jobs", getAllJobsAdmin);
router.delete("/jobs/:id", deleteJobAdmin);

router.get("/analytics", getSystemAnalytics);

export default router;
