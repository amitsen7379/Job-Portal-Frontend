import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./style.css"; // External CSS import ki gayi

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "", email: "", password: "", role: "jobseeker"
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("https://job-portal-backend-fnl7.onrender.com/api/auth/register", form);
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      navigate("/dashboard");
    } catch (error) {
      setMessage(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="centered-page">
      <form onSubmit={handleSubmit} className="card-form">
        <h1 className="form-title">Create Account</h1>
        <p className="text-muted form-subtitle">Join JobPortal</p>
        {message && <p className="text-error">{message}</p>}

        <input name="name" placeholder="Full Name" value={form.name} onChange={handleChange}
          className="form-input" />

        <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange}
          className="form-input" />

        <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange}
          className="form-input" />

        <select name="role" value={form.role} onChange={handleChange} className="form-input" style={{ marginBottom: "1.5rem" }}>
          <option value="jobseeker">Job Seeker</option>
          <option value="recruiter">Recruiter</option>
        </select>

        <button type="submit" className="btn-primary btn-full" style={{ marginTop: 0 }}>
          Register
        </button>

        <p className="text-center-muted">
          Already have an account? <Link to="/login" className="text-link">Login</Link>
        </p>
      </form>
    </div>
  );
}
