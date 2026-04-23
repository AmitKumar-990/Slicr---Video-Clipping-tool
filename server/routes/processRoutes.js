import express from "express";
import {
  processVideo,
  getProgressController,
  downloadZip,
} from "../controllers/processController.js";

const router = express.Router();

router.post("/", processVideo);
router.get("/progress", getProgressController); 
router.get("/download-all", downloadZip);

export default router;