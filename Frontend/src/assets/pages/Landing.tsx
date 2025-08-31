import { useState } from "react";
import axios from "axios";

export default function LandingPage() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string>("");
  const [countdown, setCountdown] = useState<number>(15);

  const handleUpload = async () => {
    if (!file) return alert("Please select a CV (PDF) first");

    const formData = new FormData();
    formData.append("Pdf-file", file);

    try {
      setLoading(true);
      setVideoUrl("");
      setCountdown(20);

      
      const timer = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      
      const res = await axios.post("http://localhost:3000/api/v1/uploads", formData, {
        responseType: "blob",
      });

      const videoBlob = new Blob([res.data], { type: "video/mp4" });
      const url = URL.createObjectURL(videoBlob);
      setVideoUrl(url);
    } catch (err) {
      console.error(err);
      alert("Something went wrong while uploading!");
    } finally {
      setLoading(false);
      setCountdown(0);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-blue-50 to-indigo-100 p-6">

    <div className="absolute top-10 left-10 w-72 h-72 bg-indigo-300 opacity-30 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
  <div className="absolute top-1/2 right-20 w-96 h-96 bg-pink-300 opacity-30 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
  <div className="absolute bottom-20 left-1/4 w-80 h-80 bg-yellow-300 opacity-30 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-6000"></div>


  
      {!videoUrl && (
        <div
          className={`bg-white shadow-xl rounded-2xl p-6 w-full max-w-md text-center mb-4 transition-opacity duration-500 ${
            loading ? "opacity-50 pointer-events-none" : "opacity-100"
          }`}
        >
          <h2 className="text-2xl font-semibold mb-6">Upload CV</h2>

          <div className="flex justify-center items-center">
            <input
              type="file"
              accept="application/pdf"
              onChange={(e: any) => setFile(e.target.files[0])}
              className="w-[220px] h-[40px] text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          {file && <p className="mt-2 text-sm text-green-600">File selected: {file.name}</p>}

          <button
            onClick={handleUpload}
            disabled={loading}
            className="mt-4 px-6 py-2 rounded-2xl text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 shadow-md"
          >
            {loading ? "Processing..." : "Upload & Generate Video"}
          </button>

        
          {loading && (
            <p className="mt-2 text-gray-600">
              Estimated waiting time: {countdown} second{countdown !== 1 ? "s" : ""}
            </p>
          )}
        </div>
      )}

     
      {videoUrl && (
        <div
          className="bg-white shadow-2xl rounded-2xl p-6 w-full max-w-4xl text-center mb-4 transition-opacity duration-500 opacity-100"
        >
          <h3 className="text-2xl font-bold mb-4">Your Introduction Video</h3>
          <video controls className="rounded-lg shadow-md w-full h-[500px]">
            <source src={videoUrl} type="video/mp4" />
          </video>
          <a
            href={videoUrl}
            download="intro_video.mp4"
            className="mt-3 inline-block text-indigo-600 hover:underline text-lg"
          >
            Download Video
          </a>
        </div>
      )}

      <footer className="mt-12 text-gray-500 text-sm">
        © {new Date().getFullYear()} SnapIntro | Built with ❤️ by Azlan
      </footer>
    </div>
  );
}
