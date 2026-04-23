import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import processRoutes from "./routes/processRoutes.js";
import { cleanupUploads } from "./utils/cleanupUploads.js";

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/upload", uploadRoutes);
app.use("/process", processRoutes);
app.use("/clips", express.static("clips"));

app.use("/uploads", express.static("uploads"));
app.use(express.json({ limit: "2gb" }));
app.use(express.urlencoded({ limit: "2gb", extended: true }));

setInterval(() => {
  cleanupUploads();
}, 10 * 60 * 1000);

app.get("/", (req, res) => {
  res.send("Slicr API running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});