const ProgressBar = ({ progress }) => {
  return (
    <div className="w-full bg-[#e3e8ee] rounded-full h-2 mt-3 overflow-hidden">
      <div
        className="bg-[#326789] h-2 rounded-full transition-all duration-300"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};

export default ProgressBar;