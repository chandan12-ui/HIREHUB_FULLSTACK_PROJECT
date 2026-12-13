import express from 'express';

import isAuthenticated from '../middlewares/isAuthenitcsted.js';
import { allJobsOfRecuit, getAlljobs, getJobById, postJob } from '../controllers/jobControler.js';


let router= express.Router();
router.post("/postJob",isAuthenticated,postJob);
router.get("/getAllJobs",isAuthenticated,getAlljobs);
router.get("/get/:id",isAuthenticated,getJobById);
router.get("/getAdminAllJobs",isAuthenticated,allJobsOfRecuit);

export default router;