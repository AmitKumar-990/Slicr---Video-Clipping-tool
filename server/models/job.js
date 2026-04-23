import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    filePath: String,
    status: {
      type: String,
      enum: ["uploaded", "processing", "completed", "failed"],
      default: "uploaded",
    },
    clipLength: Number,
    clips: [String],
    progress: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Job", jobSchema);