import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Jobs from "./pages/Jobs";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import JobDetails from "./pages/JobDetails";
import AddJob from "./pages/AddJob";
import MyApplications from "./pages/MyApplications";
import Applications from "./pages/Applications";
import MyJobs from "./pages/MyJobs";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/jobs/:id"
          element={<JobDetails />}
        />

        <Route path="/jobs" element={<Jobs />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/add-job"
          element={
    <ProtectedRoute>
      <AddJob />
    </ProtectedRoute>
  }
/>
<Route
  path="/applications"
  element={
    <ProtectedRoute roles={["recruiter"]}>
      <Applications />
    </ProtectedRoute>
  }
/>
<Route
  path="/my-applications"
  element={
    <ProtectedRoute roles={["jobseeker"]}>
      <MyApplications />
    </ProtectedRoute>
  }
/>
<Route
  path="/my-jobs"
  element={
    <ProtectedRoute roles={["recruiter"]}>
      <MyJobs />
    </ProtectedRoute>
  }
/>

      </Routes>
    </BrowserRouter>
  );
}