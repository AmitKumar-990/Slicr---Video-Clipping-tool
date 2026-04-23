import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { handleUpload } from "../controllers/uploadController.js";

const router = express.Router();

//  uploads folder
const uploadDir = path.join(process.cwd(), "uploads");

// ensure folder exists
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

//  multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  },
});

// multer instance (2GB)
const upload = multer({
  storage,
  limits: {
    fileSize: 2 * 1024 * 1024 * 1024,
  },
});

// route
router.post("/", upload.single("video"), handleUpload);

export default router;