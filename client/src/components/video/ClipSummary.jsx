const ClipSummary = ({ duration }) => {

  const formatTime = (sec) => {
    const minutes = Math.floor(sec / 60);
    const seconds = Math.floor(sec % 60);
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  };

  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm border border-[#e3e8ee] space-y-3">

      <h2 className="text-lg font-semibold text-[#326789]">
        Video Info
      </h2>

      <div className="flex justify-between text-sm">
        <span className="text-[#78A6C8]">Duration</span>
        <span className="text-[#326789] font-medium">
          {formatTime(duration)}
        </span>
      </div>

      <div className="flex justify-between text-sm">
        <span className="text-[#78A6C8]">Seconds</span>
        <span className="text-[#326789] font-medium">
          {Math.floor(duration)}s
        </span>
      </div>

    </div>
  );
};

export default ClipSummary;