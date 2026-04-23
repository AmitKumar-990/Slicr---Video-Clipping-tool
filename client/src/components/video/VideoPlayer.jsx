const VideoPlayer = ({ fileMeta }) => {
  const videoUrl = `http://localhost:5000/${fileMeta.filePath}`;

  return (
    <div className="bg-white rounded-2xl shadow-md border border-[#e3e8ee] p-4 space-y-3">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold text-[#326789]">
          Video Preview
        </h2>

        <span className="text-xs text-[#78A6C8]">
          Original File
        </span>
      </div>

      {/* VIDEO */}
      <div className="rounded-xl overflow-hidden border border-[#e3e8ee]">
        <video
          src={videoUrl}
          controls
          className="w-full h-[300px] object-cover bg-black"
        />
      </div>

    </div>
  );
};

export default VideoPlayer;