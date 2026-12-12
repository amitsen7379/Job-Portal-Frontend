import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./style.css";

export default function Applications() {
  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchApplications();
  }, []);

  // Get recruiter applications
  const fetchApplications = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    try {
      setError("");

      const response = await axios.get(
        "https://job-portal-backend-fnl7.onrender.com/api/applications/recruiter",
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

  // Update application status
  const updateStatus = async (applicationId, status) => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    try {
      setError("");

      await axios.put(
        `https://job-portal-backend-fnl7.onrender.com/api/applications/${applicationId}/status`,
        {
          status: status,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Refresh applications after status update
      fetchApplications();
    } catch (error) {
      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
        return;
      }

      setError(
        error.response?.data?.message ||
          "Failed to update application"
      );
    }
  };

  if (loading) {
    return (
      <div className="centered-page">
        <p className="text-muted">
          Loading applications...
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
            Job Applications
          </h1>

          <Link
            to="/dashboard"
            className="text-link"
          >
            Dashboard
          </Link>
        </div>

        {/* Error message */}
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
              No Applications
            </h2>

            <p
              className="text-muted"
              style={{ marginTop: "1rem" }}
            >
              Nobody has applied to your jobs yet.
            </p>
          </div>
        ) : (
          <div className="cards-grid">

            {/* Applications */}
            {applications.map((application) => (
              <div
                key={application._id}
                className="job-card"
              >

                {/* Current Status */}
                <span className="text-accent">
                  Status: {application.status}
                </span>

                {/* Job Title */}
                <h2
                  className="page-title"
                  style={{
                    fontSize: "1.5rem",
                    marginTop: "0.75rem",
                  }}
                >
                  {application.job?.title ||
                    "Job Deleted"}
                </h2>

                {/* Applicant Name */}
                <p
                  className="text-light-muted"
                  style={{ marginTop: "0.75rem" }}
                >
                  Applicant:{" "}
                  {application.applicant?.name ||
                    "Unknown"}
                </p>

                {/* Applicant Email */}
                <p
                  className="text-muted"
                  style={{ marginTop: "0.5rem" }}
                >
                  Email:{" "}
                  {application.applicant?.email ||
                    "No email"}
                </p>

                {/* Cover Letter */}
                {application.coverLetter && (
                  <div
                    style={{
                      marginTop: "1.25rem",
                    }}
                  >
                    <p className="text-light-muted">
                      Cover Letter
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

                {/* Applied Date */}
                <p
                  className="text-muted"
                  style={{ marginTop: "1rem" }}
                >
                  Applied on:{" "}
                  {new Date(
                    application.createdAt
                  ).toLocaleDateString()}
                </p>

                {/* Status Buttons */}
                <div
                  style={{
                    marginTop: "1.5rem",
                    display: "flex",
                    gap: "0.75rem",
                    flexWrap: "wrap",
                  }}
                >

                  {/* Shortlist */}
                  <button
                    className="btn-primary"
                    onClick={() =>
                      updateStatus(
                        application._id,
                        "Shortlisted"
                      )
                    }
                  >
                    Shortlist
                  </button>

                  {/* Select */}
                  <button
                    className="btn-secondary"
                    onClick={() =>
                      updateStatus(
                        application._id,
                        "Selected"
                      )
                    }
                  >
                    Select
                  </button>

                  {/* Reject */}
                  <button
                    className="btn-secondary"
                    onClick={() =>
                      updateStatus(
                        application._id,
                        "Rejected"
                      )
                    }
                  >
                    Reject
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
