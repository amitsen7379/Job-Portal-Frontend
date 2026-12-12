import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./style.css";

export default function AddJob() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    description: "",
    salary: "",
    jobType: "Full Time",
    skills: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    try {
      setMessage("");
      setError("");

      const response = await axios.post(
        "https://job-portal-backend-fnl7.onrender.com/api/jobs",
        {
          ...form,
          skills: form.skills
            .split(",")
            .map((skill) => skill.trim())
            .filter(Boolean),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage(response.data.message);

      setTimeout(() => {
        navigate("/jobs");
      }, 1000);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to create job"
      );
    }
  };

  return (
    <div className="centered-page">
      <form
        onSubmit={handleSubmit}
        className="card-form"
      >
        <h1 className="form-title">
          Post a Job
        </h1>

        <p className="text-muted form-subtitle">
          Create a new job opening
        </p>

        {message && (
          <p
            style={{
              color: "#22c55e",
              marginBottom: "1rem",
            }}
          >
            {message}
          </p>
        )}

        {error && (
          <p className="text-error">
            {error}
          </p>
        )}

        <input
          name="title"
          placeholder="Job Title"
          value={form.title}
          onChange={handleChange}
          className="form-input"
          required
        />

        <input
          name="company"
          placeholder="Company Name"
          value={form.company}
          onChange={handleChange}
          className="form-input"
          required
        />

        <input
          name="location"
          placeholder="Location"
          value={form.location}
          onChange={handleChange}
          className="form-input"
          required
        />

        <input
          name="salary"
          placeholder="Salary e.g. ₹6-10 LPA"
          value={form.salary}
          onChange={handleChange}
          className="form-input"
          required
        />

        <select
          name="jobType"
          value={form.jobType}
          onChange={handleChange}
          className="form-input"
        >
          <option value="Full Time">
            Full Time
          </option>

          <option value="Part Time">
            Part Time
          </option>

          <option value="Internship">
            Internship
          </option>

          <option value="Remote">
            Remote
          </option>
        </select>

        <input
          name="skills"
          placeholder="Skills: React, Node.js, MongoDB"
          value={form.skills}
          onChange={handleChange}
          className="form-input"
        />

        <textarea
          name="description"
          placeholder="Job Description"
          value={form.description}
          onChange={handleChange}
          className="form-input"
          style={{
            minHeight: "150px",
            resize: "vertical",
          }}
          required
        />

        <button
          type="submit"
          className="btn-primary btn-full"
        >
          Post Job
        </button>

        <p className="text-center-muted">
          <Link
            to="/dashboard"
            className="text-link"
          >
            Back to Dashboard
          </Link>
        </p>
      </form>
    </div>
  );
}
