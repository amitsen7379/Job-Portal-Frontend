import { Link } from "react-router-dom";
import "./style.css"; // External CSS import ki gayi

export default function Home() {
  return (
    <div className="page-container">
      <nav className="navbar">
        <h1 className="nav-logo text-accent">JobPortal</h1>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/jobs">Jobs</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>
      </nav>

      <section className="hero-section">
        <div className="hero-content">
          <p className="text-accent hero-subtitle">FIND YOUR DREAM CAREER</p>
          <h2 className="hero-title">
            Find the right job.
            <span className="text-accent"> Build your future.</span>
          </h2>
          <p className="hero-description text-muted">
            Discover opportunities and connect with companies looking for talented developers.
          </p>
          <div className="btn-group">
            <Link to="/jobs" className="btn-primary">
              Browse Jobs
            </Link>
            <Link to="/register" className="btn-secondary">
              Create Account
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
