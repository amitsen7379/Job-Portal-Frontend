import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./style.css";

export default function MyJobs() {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchMyJobs();
  }, []);

  const fetchMyJobs = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    try {
      const response = await axios.get(
        "https://job-portal-backend-fnl7.onrender.com/api/jobs"
      );

      const user = JSON.parse(
        localStorage.getItem("user")
      );

      // Only show jobs created by current recruiter
      const myJobs = response.data.jobs.filter(
        (job) =>
          job.createdBy?._id === user?.id
      );

      setJobs(myJobs);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to load jobs"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (jobId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this job?"
    );

    if (!confirmDelete) {
      return;
    }

    const token = localStorage.getItem("token");

    try {
      await axios.delete(
        `https://job-portal-backend-fnl7.onrender.com/api/jobs/${jobId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Remove deleted job from UI
      setJobs(
        jobs.filter((job) => job._id !== jobId)
      );
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to delete job"
      );
    }
  };

  if (loading) {
    return (
      <div className="centered-page">
        <p className="text-muted">
          Loading your jobs...
        </p>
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
            My Jobs
          </h1>

          <Link
            to="/dashboard"
            className="text-link"
          >
            Dashboard
          </Link>
        </div>

        {error && (
          <p className="text-error">
            {error}
          </p>
        )}

        {jobs.length === 0 ? (
          <div className="job-card">

            <h2 className="page-title">
              No Jobs Posted
            </h2>

            <p
              className="text-muted"
              style={{ marginTop: "1rem" }}
            >
              You haven't posted any jobs yet.
            </p>

            <Link
              to="/add-job"
              className="btn-primary"
              style={{
                display: "inline-block",
                textDecoration: "none",
                marginTop: "1.5rem",
              }}
            >
              Post a Job
            </Link>

          </div>
        ) : (

          <div className="cards-grid">

            {jobs.map((job) => (

              <div
                key={job._id}
                className="job-card"
              >

                <span className="text-accent">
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
                  style={{
                    marginTop: "0.5rem",
                  }}
                >
                  {job.company}
                </p>

                <p
                  className="text-muted"
                  style={{
                    marginTop: "1rem",
                  }}
                >
                  📍 {job.location}
                </p>

                <p
                  className="text-muted"
                  style={{
                    marginTop: "0.5rem",
                  }}
                >
                  💰 {job.salary}
                </p>

                <p
                  className="text-muted"
                  style={{
                    marginTop: "1rem",
                    lineHeight: "1.6",
                  }}
                >
                  {job.description}
                </p>

                {/* Buttons */}
                <div
                  style={{
                    marginTop: "1.5rem",
                    display: "flex",
                    gap: "0.75rem",
                    flexWrap: "wrap",
                  }}
                >

                  <Link
                    to={`/edit-job/${job._id}`}
                    className="btn-primary"
                    style={{
                      textDecoration: "none",
                    }}
                  >
                    Edit
                  </Link>

                  <button
                    className="btn-secondary"
                    onClick={() =>
                      handleDelete(job._id)
                    }
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>
    </div>
  );
}
