import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./style.css"; // External CSS import ki gayi

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("https://job-portal-backend-fnl7.onrender.com/api/auth/login", form);
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      navigate("/dashboard");
    } catch (error) {
      setMessage(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="centered-page">
      <form onSubmit={handleSubmit} className="card-form">
        <h1 className="form-title">Welcome Back</h1>
        <p className="text-muted form-subtitle">Login to your account</p>
        {message && <p className="text-error">{message}</p>}

        <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange}
          className="form-input" />

        <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange}
          className="form-input" />

        <button type="submit" className="btn-primary btn-full" style={{ marginTop: 0 }}>
          Login
        </button>

        <p className="text-center-muted">
          Don't have an account? <Link to="/register" className="text-link">Register</Link>
        </p>
      </form>
    </div>
  );
}
