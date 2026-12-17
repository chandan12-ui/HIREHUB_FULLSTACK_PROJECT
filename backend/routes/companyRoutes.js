import express from "express";
import isAuthenticated from "../middlewares/isAuthenitcsted.js";
import {
  registerCompany,
  getAllCompany,
  getCompany,
  updateCompany,
} from "../controllers/companyControler.js";
import { singleUpload } from "../middlewares/multer.js";

const router = express.Router();

router.post("/register", isAuthenticated, registerCompany);
router.get("/get", isAuthenticated, getAllCompany);
router.get("/get/:id", isAuthenticated, getCompany);
router.put("/update/:id", isAuthenticated, singleUpload, updateCompany);

export default router;