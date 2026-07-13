import { Link } from "react-router-dom";
import Navbar from "../Navbar";
import "./index.css";

const Home = () => {
  return (
    <div className="home-page">
      <Navbar />
      <div className="hero-section">
        <div className="hero-badge">✨ AI-Powered Resume Analysis</div>
        <h1 className="hero-title">
          Get Your Resume <span>Past the Bots</span>
        </h1>
        <p className="hero-subtitle">
          Upload your resume, compare it against any job description, and get
          an instant ATS compatibility score with AI-powered suggestions to
          land more interviews.
        </p>
        <div className="hero-actions">
          <Link to="/register" className="btn-primary">
            Analyze My Resume →
          </Link>
          <Link to="/login" className="btn-secondary">
            I already have an account
          </Link>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📄</div>
            <h3>Smart PDF Parsing</h3>
            <p>Instantly extracts and reads text from your uploaded resume.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>ATS Compatibility Score</h3>
            <p>See exactly how well your resume matches the job you want.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🤖</div>
            <h3>AI Suggestions</h3>
            <p>Get tailored bullet points and skill recommendations from AI.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;