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
      <div className="flex flex-col items-center">

        {/* HERO */}
        <div className="text-center mt-10 max-w-2xl">
          <h1 className="text-4xl md:text-4xl font-bold text-[#326789] leading-tight">
            Turn Long Videos into
            <span className="text-[#E65C4F]"> Perfect Clips</span>
          </h1>

          <p className="mt-4 text-[#78A6C8]">
            Upload your video and automatically split it into clean,
            shareable clips in seconds.
          </p>
        </div>

        {/* UPLOAD CARD */}
        <div
          id="upload"
          className="w-full max-w-xl mt-10 bg-white rounded-2xl shadow-md p-6 space-y-6"
        >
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
                  className="text-sm text-[#78A6C8] hover:text-[#E65C4F]"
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

        {/* FEATURES */}
        <div className="grid md:grid-cols-3 gap-6 mt-16 max-w-5xl w-full">
          {[
            {
              title: "Fast Processing",
              desc: "Split videos instantly using powerful backend processing.",
              icon: "⚡",
            },
            {
              title: "Auto Clip Generation",
              desc: "Automatically divide your video into equal clips.",
              icon: "🎬",
            },
            {
              title: "Easy Downloads",
              desc: "Download clips individually or all at once.",
              icon: "⬇️",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-2xl shadow-sm border border-[#e3e8ee] hover:shadow-md transition"
            >
              <div className="text-2xl">{item.icon}</div>
              <h3 className="font-semibold text-[#326789] mt-3">
                {item.title}
              </h3>
              <p className="text-sm text-[#78A6C8] mt-2">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* HOW IT WORKS */}
        <div className="mt-20 text-center max-w-4xl">
          <h2 className="text-2xl font-semibold text-[#326789] mb-10">
            How It Works
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: "📤", text: "Upload Video" },
              { icon: "⚙️", text: "Choose Clip Length" },
              { icon: "📥", text: "Download Clips" },
            ].map((step, i) => (
              <div key={i}>
                <div className="text-4xl">{step.icon}</div>
                <p className="mt-3 font-medium text-[#326789]">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 text-center">
          <h2 className="text-xl font-semibold text-[#326789]">
            Ready to split your video?
          </h2>

          <button
            onClick={() =>
              document
                .getElementById("upload")
                .scrollIntoView({ behavior: "smooth" })
            }
            className="mt-5 bg-[#E65C4F] text-white px-6 py-3 rounded-xl hover:opacity-90 transition"
          >
            Get Started
          </button>
        </div>

      </div>
    </MainLayout>
  );
};

export default UploadPage;