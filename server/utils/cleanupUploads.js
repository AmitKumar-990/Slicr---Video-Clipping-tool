import fs from "fs";
import path from "path";

const uploadDir = path.join(process.cwd(), "uploads");

export const cleanupUploads = () => {
  const now = Date.now();
  const MAX_AGE = 60 * 60 * 1000; // 1 hour

  fs.readdirSync(uploadDir).forEach((file) => {
    const filePath = path.join(uploadDir, file);
    const stats = fs.statSync(filePath);

    const age = now - stats.mtimeMs;

    if (age > MAX_AGE) {
      try {
        fs.unlinkSync(filePath);
        console.log("Deleted old upload:", file);
      } catch (err) {
        console.log("Skip delete:", file);
      }
    }
  });
};