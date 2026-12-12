import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./style.css";

export default function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    axios
      .get("https://job-portal-backend-fnl7.onrender.com/api/dashboard", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        setUser(response.data.user);
      })
      .catch(() => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login", { replace: true });
      })
      .finally(() => {
        setLoading(false);
      });
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login", { replace: true });
  };

  if (loading) {
    return (
      <div className="centered-page">
        <p className="text-muted">Loading dashboard...</p>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="page-container">

      {/* Navbar */}
      <nav className="navbar">
        <h1 className="nav-logo text-accent">
          JobPortal
        </h1>

        <div className="nav-links">
          <Link to="/">Home</Link>

          <Link to="/jobs">
            Jobs
          </Link>

          <button
            onClick={handleLogout}
            className="btn-primary"
            style={{
              padding: "0.5rem 1rem",
            }}
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Dashboard */}
      <main className="main-wrapper">

        <div className="job-card">

          <p className="text-accent">
            DASHBOARD
          </p>

          <h1
            className="page-title"
            style={{ marginTop: "0.75rem" }}
          >
            Welcome, {user.name} 👋
          </h1>

          <p
            className="text-muted"
            style={{ marginTop: "1rem" }}
          >
            Email: {user.email}
          </p>

          <p
            className="text-muted"
            style={{ marginTop: "0.5rem" }}
          >
            Role: {user.role}
          </p>


          {/* Recruiter Dashboard */}
          {user.role === "recruiter" && (
            <div
              style={{
                marginTop: "2rem",
                display: "flex",
                gap: "1rem",
                flexWrap: "wrap",
              }}
            >

              <Link
                to="/add-job"
                className="btn-primary"
                style={{
                  textDecoration: "none",
                  display: "inline-block",
                }}
              >
                Post a Job
              </Link>

              <Link
                to="/applications"
                className="btn-secondary"
                style={{
                  textDecoration: "none",
                  display: "inline-block",
                }}
              >
                View Applications
              </Link>
              <Link
                to="/my-jobs"
                className="btn-secondary"
                style={{
                  textDecoration: "none",
                  display: "inline-block",
                }}
                 >
                  My Jobs
                  </Link>

            </div>
          )}


          {/* Job Seeker Dashboard */}
          {user.role === "jobseeker" && (
            <div
              style={{
                marginTop: "2rem",
                display: "flex",
                gap: "1rem",
                flexWrap: "wrap",
              }}
            >

              <Link
                to="/jobs"
                className="btn-primary"
                style={{
                  textDecoration: "none",
                  display: "inline-block",
                }}
              >
                Browse Jobs
              </Link>

              <Link
                to="/my-applications"
                className="btn-secondary"
                style={{
                  textDecoration: "none",
                  display: "inline-block",
                }}
              >
                My Applications
              </Link>

            </div>
          )}

        </div>

      </main>
    </div>
  );
}
