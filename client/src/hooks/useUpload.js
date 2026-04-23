import { useState } from "react";
import api from "../services/api";

const MAX_SIZE_MB = 2048;
const ALLOWED_TYPES = [
  "video/mp4",
  "video/x-matroska",
  "video/quicktime",
];

export default function useUpload() {
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("idle");
  const [fileMeta, setFileMeta] = useState(null);
  const [error, setError] = useState(null);

  const validateFile = (file) => {
    if (!file.type.startsWith("video/")) {
      return "Only video files are allowed";
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      return "Supported formats: MP4, MKV";
    }

    if (file.size / (2048 * 2048) > MAX_SIZE_MB) {
      return `File size exceeds ${MAX_SIZE_MB}MB`;
    }

    return null;
  };

  const uploadFile = async (selectedFile) => {
    const validationError = validateFile(selectedFile);

    if (validationError) {
      setError(validationError);
      setStatus("error");
      return;
    }

    setFile(selectedFile);
    setStatus("uploading");
    setError(null);

    const formData = new FormData();
    formData.append("video", selectedFile);

    try {
      const res = await api.post("/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        onUploadProgress: (e) => {
          const percent = Math.round((e.loaded * 100) / e.total);
          setProgress(percent);
        },
      });

      setFileMeta({
        jobId: res.data.jobId,
        duration: res.data.duration,
      });
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(
        err.response?.data?.message || "Upload failed. Try again."
      );
    }
  };

  return {
    file,
    progress,
    status,
    fileMeta,
    error,
    uploadFile,
  };
}