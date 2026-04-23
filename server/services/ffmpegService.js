import ffmpeg from "fluent-ffmpeg";
import ffmpegPath from "ffmpeg-static";
import ffprobePath from "ffprobe-static";
import fs from "fs";
import path from "path";

ffmpeg.setFfmpegPath(ffmpegPath);
ffmpeg.setFfprobePath(ffprobePath.path);

// GLOBAL PROGRESS
let currentProgress = 0;

export const getProgress = () => currentProgress;

// GET VIDEO DURATION (REQUIRED FOR UPLOAD)
export const getVideoDuration = (filePath) => {
  return new Promise((resolve, reject) => {
    ffmpeg.ffprobe(filePath, (err, metadata) => {
      if (err) return reject(err);

      const duration = metadata.format.duration;
      resolve(duration);
    });
  });
};

export const splitVideo = (filePath, clipLength) => {
  return new Promise((resolve, reject) => {
    const outputDir = path.join(process.cwd(), "clips");

    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir);
    }

    fs.readdirSync(outputDir).forEach((file) => {
      fs.unlinkSync(path.join(outputDir, file));
    });

    currentProgress = 0;

    const outputPattern = path.join(outputDir, "clip-%03d.mp4");

    ffmpeg(filePath)
      .outputOptions([
        "-c copy",
        "-map 0",
        `-segment_time ${clipLength}`,
        "-f segment",
        "-reset_timestamps 1",
        "-avoid_negative_ts make_zero",
      ])
      .output(outputPattern)
      .on("progress", (p) => {
        currentProgress = Math.min(
          100,
          Math.round(p.percent || 0)
        );
      })
      .on("end", () => {
        currentProgress = 100;

        const files = fs.readdirSync(outputDir);
        const clips = files.map((file) => `clips/${file}`);

        resolve(clips);
      })
      .on("error", (err) => {
        console.error("FFmpeg error:", err);
        reject(err);
      })
      .run();
  });
};