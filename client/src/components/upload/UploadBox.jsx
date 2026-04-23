const UploadBox = ({ onFileSelect, error }) => {
  return (
    <div className="text-center">
      <div
        onDrop={(e) => {
          e.preventDefault();
          const file = e.dataTransfer.files[0];
          if (file) onFileSelect(file);
        }}
        onDragOver={(e) => e.preventDefault()}
        className="border-2 border-dashed border-[#78A6C8] rounded-2xl p-10 
                   hover:border-[#E65C4F] bg-[#F8FBFD] transition cursor-pointer"
      >
        <p className="text-lg font-semibold text-[#326789]">
          Drag & drop your video
        </p>

        <p className="text-sm text-[#78A6C8] mt-2">
          MP4, MKV, etc. — Max 2GB
        </p>

        <input
          type="file"
          hidden
          id="fileInput"
          accept="video/*"
          onChange={(e) => onFileSelect(e.target.files[0])}
        />

        <label
          htmlFor="fileInput"
          className="inline-block mt-5 px-5 py-2.5 
                     bg-[#326789] text-white rounded-lg 
                     hover:bg-[#285270] transition cursor-pointer"
        >
          Browse Files
        </label>
      </div>

      {error && (
        <p className="text-[#E65C4F] text-sm mt-3">{error}</p>
      )}
    </div>
  );
};

export default UploadBox;