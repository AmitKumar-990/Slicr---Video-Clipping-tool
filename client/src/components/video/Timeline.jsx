const Timeline = ({ duration, clipLength, selectedClips = [] }) => {
  const totalClips = Math.ceil(duration / clipLength);

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm border border-[#e3e8ee] space-y-4">

      <h2 className="text-lg font-semibold text-[#326789]">
        Timeline
      </h2>

      {/* TIMELINE BAR */}
      <div className="flex gap-[2px]">
        {Array.from({ length: totalClips }).map((_, i) => {
          const isSelected = selectedClips.includes(i);

          return (
            <div
              key={i}
              className={`h-3 flex-1 rounded-sm transition-all cursor-pointer
                ${
                  isSelected
                    ? "bg-[#E65C4F]"
                    : "bg-[#78A6C8] hover:bg-[#326789]"
                }`}
              title={`Clip ${i + 1}`}
            />
          );
        })}
      </div>

      {/* TIME LABELS */}
      <div className="flex justify-between text-xs text-[#78A6C8]">
        <span>0:00</span>
        <span>{formatTime(duration)}</span>
      </div>

      {/* INFO */}
      <div className="flex justify-between text-sm">
        <span className="text-[#78A6C8]">Clip Length</span>
        <span className="text-[#326789] font-medium">
          {clipLength}s
        </span>
      </div>

      <div className="flex justify-between text-sm">
        <span className="text-[#78A6C8]">Total Clips</span>
        <span className="text-[#326789] font-medium">
          {totalClips}
        </span>
      </div>

    </div>
  );
};

export default Timeline;