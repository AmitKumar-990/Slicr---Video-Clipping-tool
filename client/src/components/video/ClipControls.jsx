const ClipControls = ({ clipLength, setClipLength, duration }) => {
  const totalClips = Math.ceil(duration / clipLength);

  const isTooShort = clipLength < 50;
  const isTooMany = totalClips > 100;

  return (
    <div className="space-y-4">

      <div>
        <h2 className="text-lg font-semibold text-[#326789]">
          Clip Settings
        </h2>
        <p className="text-sm text-[#78A6C8]">
          Adjust clip duration
        </p>
      </div>

      {/* SLIDER */}
      <div>
        <label className="text-sm text-[#326789] font-medium">
          Duration: {clipLength}s
        </label>

        <input
          type="range"
          min="30"
          max="300"
          step="10"
          value={clipLength}
          onChange={(e) => setClipLength(Number(e.target.value))}
          className="w-full mt-2 accent-[#326789] cursor-pointer"
        />
      </div>

      {/* INPUT BOX */}
      <div>
        <label className="text-sm text-[#326789] font-medium">
          Or enter manually
        </label>

        <input
          type="number"
          value={clipLength}
          onChange={(e) => setClipLength(Number(e.target.value))}
          className="w-full mt-2 p-2 rounded-lg border border-[#e3e8ee] 
                     focus:outline-none focus:ring-2 focus:ring-[#326789]/30"
        />
      </div>

      {/* INFO */}
      <div className="text-sm text-[#78A6C8]">
        Total Clips: <span className="font-medium text-[#326789]">{totalClips}</span>
      </div>

      {/* ERRORS */}
      {isTooShort && (
        <p className="text-[#E65C4F] text-sm">
          Minimum 50 seconds required
        </p>
      )}

      {isTooMany && (
        <p className="text-[#E65C4F] text-sm">
          Maximum 100 clips allowed
        </p>
      )}
    </div>
  );
};

export default ClipControls;