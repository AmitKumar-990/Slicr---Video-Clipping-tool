import { useEffect, useState } from "react";
import Card from "../ui/Card";
import ProgressBar from "../ui/ProgressBar";

const FilePreviewCard = ({ file, progress, status, error }) => {
  const [thumbnail, setThumbnail] = useState(null);

  useEffect(() => {
    if (!file) return;

    let isMounted = true;

    const video = document.createElement("video");
    const url = URL.createObjectURL(file);

    video.src = url;
    video.muted = true;
    video.playsInline = true;
    video.preload = "metadata";

    const handleLoaded = () => {
      if (!isMounted) return;

      try {
        const canvas = document.createElement("canvas");
        canvas.width = video.videoWidth || 320;
        canvas.height = video.videoHeight || 180;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

        setThumbnail(canvas.toDataURL("image/png"));
      } catch (err) {
        console.error("Thumbnail error:", err);
      }
    };

    video.addEventListener("loadeddata", handleLoaded);

    return () => {
      isMounted = false;
      video.removeEventListener("loadeddata", handleLoaded);
      URL.revokeObjectURL(url);
    };
  }, [file]);

  return (
    <Card>
      <div className="flex gap-4 items-start">

        {/* THUMBNAIL */}
        {thumbnail && (
          <img
            src={thumbnail}
            alt="thumbnail"
            className="w-28 h-16 object-cover rounded-lg border border-[#d6dde3]"
          />
        )}

        {/* FILE INFO */}
        <div className="flex flex-col w-full">
          <p className="text-sm font-semibold text-[#326789] truncate">
            {file.name}
          </p>

          <p className="text-xs text-[#78A6C8]">
            {(file.size / (2048 * 2048)).toFixed(2)} MB
          </p>

          {/* UPLOADING */}
          {status === "uploading" && (
            <div className="mt-2 space-y-1">
              <ProgressBar progress={progress} />
              <p className="text-xs text-[#78A6C8]">
                Uploading... {progress}%
              </p>
            </div>
          )}

          {/* SUCCESS */}
          {status === "success" && (
            <p className="text-[#326789] text-sm mt-2 font-medium">
              Ready to process
            </p>
          )}

          {/* ERROR */}
          {status === "error" && (
            <p className="text-[#E65C4F] text-sm mt-2">
              {error}
            </p>
          )}
        </div>
      </div>
    </Card>
  );
};

export default FilePreviewCard;