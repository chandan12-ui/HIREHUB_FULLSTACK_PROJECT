import express from "express";
import isAuthenticated from "../middlewares/isAuthenitcsted.js";
import {
  applicant,
  applyJob,
  getAllJob,
  updateStatus,
} from "../controllers/applicationController.js";

const router = express.Router();

router.get("/apply/:id", isAuthenticated, applyJob);
router.get("/get", isAuthenticated, getAllJob);
router.get("/:id/applicants", isAuthenticated, applicant);
router.post("/status/:id/update", isAuthenticated, updateStatus);

export default router;