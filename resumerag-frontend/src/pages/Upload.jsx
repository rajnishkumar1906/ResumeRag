import React, { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AppContext } from "../context/AppContext";
import Resume from "../components/Resume";

// Removed hardcoded BASE_URL. Context handles the base path, which is now relative.

const Upload = () => {
  const navigate = useNavigate();
  // Destructure backendUrl (which is now "") from context
  const { isLoggedIn, backendUrl } = useContext(AppContext); 

  const [user, setUser] = useState({});
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [resumes, setResumes] = useState([]);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadError, setUploadError] = useState("");
  const [selectedResume, setSelectedResume] = useState(null);

  useEffect(() => {
    if (!isLoggedIn) navigate("/login", { replace: true });
    else {
      fetchProfile();
      fetchResumes();
    }
  }, [isLoggedIn, navigate]);

  const fetchProfile = async () => {
    const token = localStorage.getItem("authToken");
    if (!token) return;
    try {
      // Uses relative path: /auth/profile/
      const res = await axios.get(`${backendUrl}/auth/profile/`, { 
        headers: { Authorization: `Token ${token}` },
      });
      setUser(res.data.user);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchResumes = async () => {
    const token = localStorage.getItem("authToken");
    if (!token) return;
    try {
      // Uses relative path: /resumes/
      const res = await axios.get(`${backendUrl}/resumes/?limit=10&offset=0`, { 
        headers: { Authorization: `Token ${token}` },
      });
      setResumes(res.data.resumes || []);
    } catch (err) {
      console.error(err);
    }
  };

  const handleFileChange = (e) => setFiles(Array.from(e.target.files));

  const handleUpload = async () => {
    if (files.length === 0) {
      setUploadError("Select at least one file.");
      return;
    }

    const token = localStorage.getItem("authToken");
    if (!token) {
      setUploadError("Login required.");
      return;
    }

    const formData = new FormData();
    files.forEach((file) => formData.append("resume_file", file));

    setUploading(true);
    setUploadProgress(0);
    setUploadError("");

    try {
      // Uses relative path: /resumes/upload/
      await axios.post(`${backendUrl}/resumes/upload/`, formData, { 
        headers: { "Content-Type": "multipart/form-data", Authorization: `Token ${token}` },
        onUploadProgress: (progressEvent) => {
          const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          setUploadProgress(percent);
        },
      });
      setFiles([]);
      fetchResumes();
    } catch (err) {
      console.error(err);
      setUploadError(err.response?.data?.error || "Upload failed.");
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const formatSkills = (skills) => {
    if (!skills) return "Not extracted";
    // Handles array, object, or string output from the backend
    if (Array.isArray(skills)) return skills.join(", "); 
    if (typeof skills === "object") return Object.values(skills).flat().join(", ");
    return skills.toString();
  };

  const formatExperience = (text, years) => `${text || "No experience"} (${years || 0} yrs)`;

  return (
    <div className="mt-10 min-h-80vw bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-500 to-purple-500 py-12 shadow-md">
        <div className="container mx-auto px-6 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">Resume Upload</h1>
          <p className="text-lg md:text-xl">Upload and manage resumes efficiently</p>
        </div>
      </section>

      <main className="container mx-auto px-6 py-10">
        {/* Upload Section */}
        <div className="bg-white p-8 rounded-xl shadow-lg mb-10">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">Upload Resumes</h2>
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <input
              type="file"
              multiple
              onChange={handleFileChange}
              className="border border-gray-300 rounded-lg p-2 w-full md:w-1/2 focus:ring-2 focus:ring-indigo-500"
            />
            <button
              onClick={handleUpload}
              disabled={uploading}
              className={`bg-indigo-600 text-white px-6 py-3 rounded-lg shadow hover:bg-indigo-700 transition font-semibold ${uploading ? "opacity-70 cursor-not-allowed" : ""}`}
            >
              {uploading ? `Uploading... ${uploadProgress}%` : "Upload"}
            </button>
          </div>
          {uploadError && <p className="text-red-600 mt-2">{uploadError}</p>}
          {uploading && (
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div className="bg-indigo-600 h-2 rounded-full" style={{ width: `${uploadProgress}%` }}></div>
            </div>
          )}
        </div>

        {/* Resume Cards */}
        <h2 className="text-2xl font-semibold mb-6 text-gray-800">Uploaded Resumes</h2>
        {resumes.length === 0 ? (
          <p className="text-gray-500">No resumes uploaded yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {resumes.map((resume) => (
              <div
                key={resume.id}
                className="bg-white p-5 rounded-xl shadow-md hover:shadow-xl transition flex flex-col justify-between transform hover:-translate-y-1"
              >
                <div>
                  <h3 className="font-bold text-lg mb-2">{resume.name || resume.resume_file.split("/").pop()}</h3>
                  <p className="text-sm"><strong>Email:</strong> {resume.email || "Not extracted"}</p>
                  <p className="text-sm"><strong>Skills:</strong> {formatSkills(resume.skills)}</p>
                  <p className="text-sm"><strong>Experience:</strong> {formatExperience(resume.experience_text, resume.experience_years)}</p>
                </div>
                <button
                  onClick={() => setSelectedResume(resume)}
                  className="mt-4 px-4 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700 transition font-semibold"
                >
                  👁️ View Resume
                </button>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Resume Modal */}
      {selectedResume && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white max-w-4xl w-full rounded-2xl shadow-2xl p-6 overflow-y-auto max-h-[90vh] relative">
            <button
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl font-bold"
              onClick={() => setSelectedResume(null)}
            >
              &times;
            </button>
            <Resume candidate={selectedResume} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Upload;