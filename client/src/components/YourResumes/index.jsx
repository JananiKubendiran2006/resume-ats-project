import { API_URL } from "../../config";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Navbar";
import "./index.css";

const YourResumes = () => {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [analysisResult, setAnalysisResult] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleFileChange = (e) => {
    setError("");
    setSelectedFile(e.target.files[0]);
  };

  const handleJobDescriptionChange = (e) => {
    setJobDescription(e.target.value);
  };

  const handleUploadAndAnalyze = async () => {
    if (!selectedFile) {
      setError("Please select a PDF resume first.");
      return;
    }
    if (!jobDescription.trim()) {
      setError("Please paste a job description.");
      return;
    }

    setError("");
    setLoading(true);
    const token = localStorage.getItem("token");

    try {
      // STEP 1: Upload Resume
      const formData = new FormData();
      formData.append("resume", selectedFile);

      const uploadResponse = await fetch(`${API_URL}/resume/upload`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      const uploadData = await uploadResponse.json();

      if (!uploadResponse.ok) {
        setError(uploadData.error || "Upload failed");
        setLoading(false);
        return;
      }

      // STEP 2: Analyze Resume
      const rawData = {
        resumeText: uploadData.text,
        jobDescription: jobDescription,
      };

      const analyzeResponse = await fetch(`${API_URL}/resume/analyze`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(rawData),
      });

      const analyzeData = await analyzeResponse.json();

      if (!analyzeResponse.ok) {
        setError(analyzeData.error || "Analysis failed");
        setLoading(false);
        return;
      }

      setAnalysisResult(analyzeData);
      setShowModal(true);
      setLoading(false);
    } catch (err) {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  const report =
    analysisResult?.suggestions?.analysis ??
    analysisResult?.suggestions ??
    analysisResult;

  return (
    <div className="resumes-page">
      <Navbar />
      <div className="resumes-container">
        <div className="resumes-header">
          <h1>Analyze Your Resume</h1>
          <p>Upload your resume and paste a job description to get your ATS score</p>
        </div>

        {error && <p className="error-banner">{error}</p>}

        <div className="upload-card">
          <div className="upload-section">
            <label className="section-label">Resume (PDF)</label>
            <label className="file-drop">
              <input type="file" accept=".pdf" onChange={handleFileChange} hidden />
              {selectedFile ? (
                <span className="file-name">📄 {selectedFile.name}</span>
              ) : (
                <span className="file-placeholder">Click to select a PDF file</span>
              )}
            </label>
          </div>

          <div className="upload-section">
            <label className="section-label">Job Description</label>
            <textarea
              className="jd-textarea"
              placeholder="Paste the job description here..."
              value={jobDescription}
              onChange={handleJobDescriptionChange}
              rows={8}
            />
          </div>

          <button
            className="analyze-btn"
            onClick={handleUploadAndAnalyze}
            disabled={loading}
          >
            {loading ? "Analyzing..." : "Upload & Analyze →"}
          </button>
        </div>

        {analysisResult?.success && !showModal && (
          <button className="view-report-btn" onClick={() => setShowModal(true)}>
            View Last Report
          </button>
        )}
      </div>

      {showModal && analysisResult?.success && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            <h2>ATS Resume Analysis Report</h2>

            <div className="score-section">
              <div className="score-circle">
                <span className="score-number">{analysisResult.atsScore}%</span>
                <span className="score-label">Keyword Score</span>
              </div>
              {report?.matchScore !== undefined && (
                <div className="score-circle score-circle-ai">
                  <span className="score-number">{report.matchScore}%</span>
                  <span className="score-label">AI Match Score</span>
                </div>
              )}
            </div>

            {report?.strengths?.length > 0 && (
              <div className="report-section">
                <h3>✅ Strengths</h3>
                <ul>
                  {report.strengths.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {report?.missingSkills?.length > 0 && (
              <div className="report-section">
                <h3>⚠️ Missing Skills</h3>
                <ul>
                  {report.missingSkills.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {report?.suggestions?.length > 0 && (
              <div className="report-section">
                <h3>💡 Suggestions</h3>
                <ul>
                  {report.suggestions.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {report?.improvedBulletPoints?.length > 0 && (
              <div className="report-section">
                <h3>✍️ Improved Bullet Points</h3>
                <ul>
                  {report.improvedBulletPoints.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default YourResumes;