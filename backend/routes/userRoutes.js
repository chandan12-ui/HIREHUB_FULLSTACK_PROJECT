import express from 'express';
import { login, logOut, register, updateProfile } from '../controllers/userControler.js';
import isAuthenticated from '../middlewares/isAuthenitcsted.js';
import { singleUpload } from '../middlewares/multer.js';

let router= express.Router();

router.post("/register", singleUpload,register);
router.post("/login", login);
router.put("/profile/update", isAuthenticated, singleUpload, updateProfile);
router.get("/logout",logOut);

export default router;