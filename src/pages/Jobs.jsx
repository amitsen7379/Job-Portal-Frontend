import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./style.css";

export default function Jobs() {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await axios.get(
        "https://job-portal-backend-fnl7.onrender.com/api/jobs"
      );

      setJobs(response.data.jobs);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to load jobs"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleApply = (jobId) => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    navigate(`/jobs/${jobId}`);
  };

  if (loading) {
    return (
      <div className="centered-page">
        <p className="text-muted">Loading jobs...</p>
      </div>
    );
  }

  return (
    <div
      className="page-container"
      style={{ padding: "2rem" }}
    >
      <div className="main-wrapper">

        <div className="header-row">
          <h1 className="page-title">Latest Jobs</h1>

          <div>
            <Link
              to="/"
              className="text-link"
              style={{ marginRight: "1rem" }}
            >
              Home
            </Link>

            <Link
              to="/dashboard"
              className="text-link"
            >
              Dashboard
            </Link>
          </div>
        </div>

        {message && (
          <p className="text-error">{message}</p>
        )}

        {jobs.length === 0 ? (
          <div className="job-card">
            <h2 className="page-title">
              No jobs available
            </h2>

            <p
              className="text-muted"
              style={{ marginTop: "1rem" }}
            >
              Recruiters haven't posted any jobs yet.
            </p>
          </div>
        ) : (
          <div className="cards-grid">
            {jobs.map((job) => (
              <div
                key={job._id}
                className="job-card"
              >
                <span
                  className="text-accent"
                  style={{ fontSize: "0.875rem" }}
                >
                  {job.jobType}
                </span>

                <h2
                  className="page-title"
                  style={{
                    fontSize: "1.5rem",
                    marginTop: "0.75rem",
                  }}
                >
                  {job.title}
                </h2>

                <p
                  className="text-light-muted"
                  style={{ marginTop: "0.5rem" }}
                >
                  {job.company}
                </p>

                <p
                  className="text-muted"
                  style={{ marginTop: "1rem" }}
                >
                  📍 {job.location}
                </p>

                <p
                  className="text-muted"
                  style={{ marginTop: "0.25rem" }}
                >
                  💰 {job.salary}
                </p>

                <button
                  className="btn-primary btn-full"
                  onClick={() => handleApply(job._id)}
                >
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
