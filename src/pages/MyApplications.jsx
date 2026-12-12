import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./style.css";

export default function MyApplications() {
  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    try {
      const response = await axios.get(
        "https://job-portal-backend-fnl7.onrender.com/api/applications/my",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setApplications(response.data.applications);
    } catch (error) {
      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
        return;
      }

      setError(
        error.response?.data?.message ||
          "Failed to load applications"
      );
    } finally {
      setLoading(false);
    }
  };

  // Status ke according text
  const getStatusMessage = (status) => {
    switch (status) {
      case "Applied":
        return "Your application has been submitted.";

      case "Shortlisted":
        return "Congratulations! You have been shortlisted.";

      case "Selected":
        return "Congratulations! You have been selected.";

      case "Rejected":
        return "Unfortunately, your application was rejected.";

      default:
        return "";
    }
  };

  if (loading) {
    return (
      <div className="centered-page">
        <p className="text-muted">
          Loading your applications...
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

        {/* Header */}
        <div className="header-row">
          <h1 className="page-title">
            My Applications
          </h1>

          <div>
            <Link
              to="/jobs"
              className="text-link"
              style={{ marginRight: "1rem" }}
            >
              Browse Jobs
            </Link>

            <Link
              to="/dashboard"
              className="text-link"
            >
              Dashboard
            </Link>
          </div>
        </div>

        {/* Error */}
        {error && (
          <p
            className="text-error"
            style={{ marginBottom: "1rem" }}
          >
            {error}
          </p>
        )}

        {/* No applications */}
        {applications.length === 0 ? (
          <div className="job-card">

            <h2 className="page-title">
              No Applications Yet
            </h2>

            <p
              className="text-muted"
              style={{ marginTop: "1rem" }}
            >
              You haven't applied for any jobs yet.
            </p>

            <Link
              to="/jobs"
              className="btn-primary"
              style={{
                display: "inline-block",
                textDecoration: "none",
                marginTop: "1.5rem",
              }}
            >
              Browse Jobs
            </Link>

          </div>
        ) : (

          <div className="cards-grid">

            {applications.map((application) => (

              <div
                key={application._id}
                className="job-card"
              >

                {/* Status */}
                <span className="text-accent">
                  Status: {application.status}
                </span>

                {/* Status message */}
                <p
                  className="text-muted"
                  style={{
                    marginTop: "0.75rem",
                  }}
                >
                  {getStatusMessage(
                    application.status
                  )}
                </p>

                {/* Job title */}
                <h2
                  className="page-title"
                  style={{
                    fontSize: "1.5rem",
                    marginTop: "1rem",
                  }}
                >
                  {application.job?.title ||
                    "Job Deleted"}
                </h2>

                {/* Company */}
                <p
                  className="text-light-muted"
                  style={{
                    marginTop: "0.5rem",
                  }}
                >
                  {application.job?.company ||
                    "Unknown Company"}
                </p>

                {/* Location */}
                {application.job?.location && (
                  <p
                    className="text-muted"
                    style={{
                      marginTop: "0.75rem",
                    }}
                  >
                    📍 {application.job.location}
                  </p>
                )}

                {/* Salary */}
                {application.job?.salary && (
                  <p
                    className="text-muted"
                    style={{
                      marginTop: "0.5rem",
                    }}
                  >
                    💰 {application.job.salary}
                  </p>
                )}

                {/* Applied Date */}
                <p
                  className="text-muted"
                  style={{
                    marginTop: "1rem",
                  }}
                >
                  Applied on:{" "}
                  {new Date(
                    application.createdAt
                  ).toLocaleDateString()}
                </p>

                {/* Cover Letter */}
                {application.coverLetter && (
                  <div
                    style={{
                      marginTop: "1.25rem",
                    }}
                  >
                    <p className="text-light-muted">
                      Your Cover Letter
                    </p>

                    <p
                      className="text-muted"
                      style={{
                        marginTop: "0.5rem",
                        lineHeight: "1.6",
                      }}
                    >
                      {application.coverLetter}
                    </p>
                  </div>
                )}

              </div>

            ))}

          </div>

        )}

      </div>
    </div>
  );
}
