import { useNavigate } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";
import UploadBox from "../components/upload/UploadBox";
import FilePreviewCard from "../components/upload/FilePreviewCard";
import Button from "../components/ui/Button";
import useUpload from "../hooks/useUpload";

const UploadPage = () => {
  const navigate = useNavigate();

  const { file, progress, status, error, fileMeta, uploadFile } =
    useUpload();

  return (
    <MainLayout>
      <div className="flex flex-col items-center justify-center min-h-[80vh]">

        {/* HEADER */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#326789]">
            Upload Your Video
          </h1>
          <p className="text-[#78A6C8] mt-2 text-sm">
            Start by uploading a file to begin editing
          </p>
        </div>

        {/* CARD CONTAINER */}
        <div className="w-full max-w-xl bg-white rounded-2xl shadow-md p-6 space-y-6">

          {!file && (
            <UploadBox onFileSelect={uploadFile} error={error} />
          )}

          {file && (
            <>
              <FilePreviewCard
                file={file}
                progress={progress}
                status={status}
                error={error}
              />

              <div className="flex justify-between items-center">
                <button
                  onClick={() => window.location.reload()}
                  className="text-sm text-[#78A6C8] hover:text-[#E65C4F] transition"
                >
                  Change File
                </button>

                <Button
                  disabled={status !== "success"}
                  onClick={() =>
                    navigate("/editor", { state: { fileMeta } })
                  }
                >
                  Continue →
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </MainLayout>
  );
};

export default UploadPage;