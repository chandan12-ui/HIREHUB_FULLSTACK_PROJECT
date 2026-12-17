import express from "express";
import isAuthenticated from "../middlewares/isAuthenitcsted.js";
import {
  postJob,
  getAlljobs,
  getJobById,
  allJobsOfRecuit,
} from "../controllers/jobControler.js";

const router = express.Router();

// Recruiter-only
router.post("/postJob", isAuthenticated, postJob);
router.get("/getAdminAllJobs", isAuthenticated, allJobsOfRecuit);

// Public — anyone can see jobs and job details
router.get("/getAllJobs", getAlljobs);
router.get("/get/:id", getJobById);

export default router;