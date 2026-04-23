import { useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../services/api";
import MainLayout from "../components/layout/MainLayout";
import ClipSummary from "../components/video/ClipSummary";
import Button from "../components/ui/Button";
import ClipControls from "../components/video/ClipControls";

const EditorPage = () => {
  const { state } = useLocation();
  const { fileMeta } = state || {};

  const jobId = fileMeta?.jobId;

  const [clipLength, setClipLength] = useState(60);
  const [clips, setClips] = useState([]);
  const [selectedClips, setSelectedClips] = useState([]);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("idle");

  if (!fileMeta) {
    return (
      <div className="text-center mt-10 text-gray-400">
        No video found
      </div>
    );
  }

  const totalClips = Math.ceil(fileMeta.duration / clipLength);
  const isTooShort = clipLength < 50;
  const isTooMany = totalClips > 100;
  const isInvalid = isTooShort || isTooMany;

  const estimatedTime = Math.ceil(fileMeta.duration / 20);

  // ✅ LOAD SAVED STATE
  useEffect(() => {
    const saved = localStorage.getItem("project");
    if (saved) {
      const data = JSON.parse(saved);
      setClipLength(data.clipLength || 60);
      setClips(data.clips || []);
    }
  }, []);

  // ✅ SAVE STATE
  useEffect(() => {
    localStorage.setItem(
      "project",
      JSON.stringify({
        clipLength,
        clips,
        jobId,
      })
    );
  }, [clipLength, clips, jobId]);

  // ✅ PROGRESS POLLING
  useEffect(() => {
    if (!loading || !jobId) return;

    const interval = setInterval(async () => {
      try {
        const res = await api.get(`/process/progress?jobId=${jobId}`);
        const prog = res.data.progress;

        setProgress(prog);

        if (prog >= 100) {
          clearInterval(interval);
        }
      } catch (err) {
        console.error("Progress fetch failed", err);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [loading, jobId]);

  // ✅ PROCESS VIDEO
  const handleProcess = async () => {
    try {
      setLoading(true);
      setStatus("processing");
      setProgress(0);

      const res = await api.post("/process", {
        jobId,
        clipLength,
      });

      setClips(res.data.clips);
      setSelectedClips([]);
      setStatus("done");
    } catch (err) {
      console.error("Processing failed", err);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  // ✅ AUTO REPROCESS (SMART)
  useEffect(() => {
    if (!fileMeta) return;
    if (clipLength < 50) return;
    if (status === "idle") return;

    const timer = setTimeout(() => {
      handleProcess();
    }, 800);

    return () => clearTimeout(timer);
  }, [clipLength]);

  // ✅ SELECT CLIPS
  const toggleClip = (clip) => {
    setSelectedClips((prev) =>
      prev.includes(clip)
        ? prev.filter((c) => c !== clip)
        : [...prev, clip]
    );
  };

  // ✅ DOWNLOAD SINGLE
  const handleDownload = async (clip, index) => {
    try {
      const response = await fetch(`${api.defaults.baseURL}/${clip}`);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = `clip-${index + 1}.mp4`;

      document.body.appendChild(a);
      a.click();
      a.remove();

      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Download failed", err);
    }
  };

  // ✅ FORMAT TIME
  const formatTime = (sec) =>
    `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(
      Math.floor(sec % 60)
    ).padStart(2, "0")}`;

  return (
    <MainLayout>
      <div className="min-h-screen p-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* LEFT PANEL */}
          <div className="space-y-6">

            <div className="bg-white p-5 rounded-2xl shadow-md border border-[#e3e8ee] space-y-4">

              <ClipControls
                duration={fileMeta.duration}
                clipLength={clipLength}
                setClipLength={setClipLength}
              />

              <ClipSummary duration={fileMeta.duration} />

              <p className="text-sm text-[#78A6C8] text-center">
                Estimated time: ~{estimatedTime}s
              </p>

              <Button
                disabled={isInvalid || loading}
                onClick={handleProcess}
                className="w-full"
              >
                {loading
                  ? `Processing... ${progress}%`
                  : "Start Processing"}
              </Button>

              {/* PROGRESS BAR */}
              {loading && (
                <div className="space-y-2">
                  <div className="w-full bg-[#e3e8ee] rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-[#E65C4F] h-2 transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>

                  <p className="text-xs text-[#78A6C8] text-center">
                    Processing video... {progress}%
                  </p>
                </div>
              )}

              {isInvalid && (
                <p className="text-[#E65C4F] text-sm text-center">
                  Fix errors before processing
                </p>
              )}
            </div>
          </div>

          {/* RIGHT PANEL */}
          <div className="md:col-span-2">

            {/* HEADER */}
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-[#326789]">
                Generated Clips
              </h3>

              {clips.length > 0 && !loading && (
                <button
                  onClick={() =>
                    window.open(
                      `${api.defaults.baseURL}/process/download-all`,
                      "_blank"
                    )
                  }
                  className="px-4 py-2 bg-[#326789] text-white rounded-lg text-sm hover:opacity-90"
                >
                  Download All
                </button>
              )}
            </div>

            <div className="pb-4">
              Click on clips to select
            </div>

            {/* SELECTED BAR */}
            {selectedClips.length > 0 && (
              <div className="mb-4 flex justify-between items-center bg-[#F8FBFD] border border-[#e3e8ee] rounded-xl px-4 py-2">
                <p className="text-sm text-[#326789]">
                  {selectedClips.length} selected
                </p>

                <div className="flex gap-3">
                  <button
                    onClick={() => setSelectedClips([])}
                    className="text-sm text-[#78A6C8]"
                  >
                    Clear
                  </button>

                  <button
                    onClick={() => {
                      selectedClips.forEach((clip, i) =>
                        handleDownload(clip, i)
                      );
                    }}
                    className="px-3 py-1 bg-[#E65C4F] text-white rounded-lg text-sm"
                  >
                    Download Selected
                  </button>
                </div>
              </div>
            )}

            {/* LOADING SKELETON */}
            {loading && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="bg-white rounded-xl p-4 shadow-sm border border-[#e3e8ee] animate-pulse"
                  >
                    <div className="w-full h-40 bg-[#e3e8ee] rounded-lg mb-3" />
                    <div className="h-4 bg-[#e3e8ee] rounded w-1/2 mb-2" />
                  </div>
                ))}
              </div>
            )}

            {/* CLIPS */}
            {!loading && clips.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {clips.map((clip, index) => {
                  const start = index * clipLength;
                  const end = Math.min(
                    (index + 1) * clipLength,
                    fileMeta.duration
                  );

                  const isSelected = selectedClips.includes(clip);

                  return (
                    <div
                      key={index}
                      onClick={() => toggleClip(clip)}
                      className={`cursor-pointer rounded-xl overflow-hidden border transition ${
                        isSelected
                          ? "border-[#E65C4F] ring-2 ring-[#E65C4F]/20"
                          : "border-[#e3e8ee] hover:shadow-md"
                      }`}
                    >
                      <div className="relative">
                        <video
                          src={`${api.defaults.baseURL}/${clip}`}
                          className="w-full h-40 object-cover"
                          muted
                          loop
                          onMouseEnter={(e) => {
                            const v = e.target;
                            v.currentTime = v.duration / 2;
                            v.play();
                          }}
                          onMouseLeave={(e) => {
                            e.target.pause();
                          }}
                        />

                        <div className="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded">
                          {clipLength}s
                        </div>
                      </div>

                      <div className="p-3 flex justify-between items-center">
                        <div>
                          <p className="text-sm font-medium text-[#326789]">
                            {formatTime(start)} - {formatTime(end)}
                          </p>
                          <p className="text-xs text-[#78A6C8]">
                            Clip #{index + 1}
                          </p>
                        </div>

                        <div
                          className="flex gap-3"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <a
                            href={`${api.defaults.baseURL}/${clip}`}
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs text-[#78A6C8]"
                          >
                            View
                          </a>

                          <button
                            onClick={() =>
                              handleDownload(clip, index)
                            }
                            className="text-xs text-[#326789]"
                          >
                            Download
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {!loading && clips.length === 0 && (
              <div className="text-[#78A6C8] text-sm">
                No clips generated yet
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default EditorPage;