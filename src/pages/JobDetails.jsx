import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate, useParams } from "react-router-dom";
import "./style.css";

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [coverLetter, setCoverLetter] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchJob();
  }, [id]);

  const fetchJob = async () => {
    try {
      const response = await axios.get(
        `https://job-portal-backend-fnl7.onrender.com/api/jobs/${id}`
      );

      setJob(response.data.job);
    } catch (error) {
      setError(
        error.response?.data?.message || "Job not found"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    try {
      setMessage("");
      setError("");

      const response = await axios.post(
        "https://job-portal-backend-fnl7.onrender.com/api/applications",
        {
          jobId: id,
          coverLetter,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage(response.data.message);
      setCoverLetter("");
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to apply for this job"
      );
    }
  };

  if (loading) {
    return (
      <div className="centered-page">
        <p className="text-muted">Loading job...</p>
      </div>
    );
  }

  if (error && !job) {
    return (
      <div className="centered-page">
        <p className="text-error">{error}</p>

        <Link to="/jobs" className="text-link">
          Back to Jobs
        </Link>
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
          <h1 className="page-title">
            Job Details
          </h1>

          <Link to="/jobs" className="text-link">
            ← Back to Jobs
          </Link>
        </div>

        <div className="job-card">

          <span className="text-accent">
            {job.jobType}
          </span>

          <h1
            className="page-title"
            style={{ marginTop: "0.75rem" }}
          >
            {job.title}
          </h1>

          <p
            className="text-light-muted"
            style={{ marginTop: "0.75rem" }}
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
            style={{ marginTop: "0.5rem" }}
          >
            💰 {job.salary}
          </p>

          <div style={{ marginTop: "2rem" }}>
            <h2 className="page-title">
              Job Description
            </h2>

            <p
              className="text-muted"
              style={{
                marginTop: "1rem",
                lineHeight: "1.7",
              }}
            >
              {job.description}
            </p>
          </div>

          {job.skills && job.skills.length > 0 && (
            <div style={{ marginTop: "2rem" }}>
              <h2 className="page-title">
                Required Skills
              </h2>

              <p
                className="text-muted"
                style={{ marginTop: "1rem" }}
              >
                {job.skills.join(", ")}
              </p>
            </div>
          )}

          <div style={{ marginTop: "2rem" }}>

            <h2 className="page-title">
              Apply for this Job
            </h2>

            {message && (
              <p
                style={{
                  marginTop: "1rem",
                  color: "#22c55e",
                }}
              >
                {message}
              </p>
            )}

            {error && (
              <p
                className="text-error"
                style={{ marginTop: "1rem" }}
              >
                {error}
              </p>
            )}

            <textarea
              placeholder="Write a cover letter (optional)"
              value={coverLetter}
              onChange={(e) =>
                setCoverLetter(e.target.value)
              }
              className="form-input"
              style={{
                minHeight: "150px",
                marginTop: "1rem",
                resize: "vertical",
              }}
            />

            <button
              onClick={handleApply}
              className="btn-primary btn-full"
            >
              Apply Now
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}
