import "./Home.css";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <div className="home-hero">
        <div className="home-hero-content">
          <h1 className="home-title">Find Your Next Trail</h1>
          <p className="home-subtitle">
            Discover national parks, explore hiking trails, and get personalized 
            recommendations powered by AI.
          </p>
          <button className="home-btn" onClick={() => navigate("/explore")}>
            Start Exploring
          </button>
        </div>
      </div>

      <div className="home-features">
        <div className="feature-card">
          <span className="feature-icon">🗺️</span>
          <h3>Search Parks</h3>
          <p>Browse national parks across every US state with detailed information and activities.</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">🤖</span>
          <h3>AI Recommendations</h3>
          <p>Get personalized trail suggestions based on your fitness level and preferences.</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">🥾</span>
          <h3>Trail Details</h3>
          <p>View difficulty, distance, elevation and everything you need before hitting the trail.</p>
        </div>
      </div>
    </div>
  );
}