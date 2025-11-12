import express from "express";
import multer from "multer";
import { uploadFile, getAllFiles, getFileById } from "../controller/file.controller.js"; 
import { isTeacher, protectRoute } from "../middleware/auth.middleware.js";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post("/", protectRoute, isTeacher,upload.single("file"), uploadFile);


router.get("/", getAllFiles);
router.get("/:id", getFileById);

export default router;
