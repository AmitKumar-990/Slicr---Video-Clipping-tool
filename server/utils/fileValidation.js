export const validateFile = (file) => {
  const allowedTypes = ["video/mp4", "video/quicktime", "video/x-matroska"];

  if (!file) {
    return "No file uploaded";
  }

  if (!allowedTypes.includes(file.mimetype)) {
    return "Unsupported file format";
  }

  if (!file.mimetype.startsWith("video/")) {
  return "Only video files allowed";
}
  return null;
};