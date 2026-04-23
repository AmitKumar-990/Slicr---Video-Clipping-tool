import { splitVideo, getProgress } from "../services/ffmpegService.js";
import archiver from "archiver";
import fs from "fs";
import path from "path";
import Job from "../models/Job.js";

// PROCESS VIDEO
// export const processVideo = async (req, res) => {
//   try {
//     const { filePath, clipLength } = req.body;

//     const clips = await splitVideo(filePath, clipLength);

//     res.json({ clips });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Processing failed" });
//   }
// };

export const processVideo = async (req, res) => {
  try {
    const { jobId, clipLength } = req.body;

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    job.status = "processing";
    job.clipLength = clipLength;
    await job.save();

    const clips = await splitVideo(job.filePath, clipLength);

    job.status = "completed";
    job.clips = clips;
    job.progress = 100;
    await job.save();

    res.json({ clips });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Processing failed" });
  }
};

// PROGRESS API
// export const getProgressController = (req, res) => {
//   res.json({ progress: getProgress() });
// };

export const getProgressController = async (req, res) => {
  const { jobId } = req.query;

  const job = await Job.findById(jobId);

  if (!job) {
    return res.status(404).json({ message: "Job not found" });
  }

  res.json({
    progress: job.progress,
    status: job.status,
  });
};

//DOWNLOAD ZIP
export const downloadZip = (req, res) => {
  try {
    const clipsDir = path.join(process.cwd(), "clips");

    if (!fs.existsSync(clipsDir)) {
      return res.status(404).json({
        message: "No clips found",
      });
    }

    res.attachment("clips.zip");

    const archive = archiver("zip", {
      zlib: { level: 9 },
    });

    archive.pipe(res);

    fs.readdirSync(clipsDir).forEach((file) => {
      archive.file(path.join(clipsDir, file), {
        name: file,
      });
    });

    archive.finalize();
  } catch (err) {
    console.error("ZIP error:", err);
    res.status(500).json({
      message: "ZIP download failed",
    });
  }
};