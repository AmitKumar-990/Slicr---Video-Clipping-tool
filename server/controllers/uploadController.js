import path from "path";
import { validateFile } from "../utils/fileValidation.js";
import { getVideoDuration } from "../services/ffmpegService.js";
import Job from "../models/Job.js";

export const handleUpload = async (req, res) => {
  try {
    const file = req.file;

    const validationError = validateFile(file);
    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const filePath = file.path;

    const duration = await getVideoDuration(filePath);

    // max 60 minutes = 3600 sec
    if (duration > 3600) {
      return res.status(400).json({
        message: "Video exceeds 60 minutes limit",
      });
    }

    // return res.json({
    //   filePath,
    //   fileName: path.basename(filePath),
    //   fileSize: file.size,
    //   duration,
    // });
    const job = await Job.create({
      filePath,
      status: "uploaded",
    });

    return res.json({
      jobId: job._id,
      duration,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Upload failed",
    });
  }
};