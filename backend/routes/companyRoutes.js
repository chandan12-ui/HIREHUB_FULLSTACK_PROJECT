import express from 'express';

import isAuthenticated from '../middlewares/isAuthenitcsted.js';
import { getAllCompany, getComapany, registerCompaany, updateCompany } from '../controllers/companyControler.js';
import { singleUpload } from "../middlewares/multer.js";

let router= express.Router();

router.post("/register", isAuthenticated,registerCompaany);
router.get("/get", isAuthenticated,getAllCompany);
router.get("/get/:id",isAuthenticated,getComapany);
router.put("/update/:id", isAuthenticated, singleUpload, updateCompany);


export default router;