import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router";

import Student from "./Student";
import Admin from "./Admin";
import TrackComplaint from "./TrackComplaint";
import StudentRegister from "./StudentRegister";
import StudentLogin from "./StudentLogin";
import StudentDashboard from "./StudentDashboard";
import "./App.css";

// Protected Route
function ProtectedRoute({ children }) {
const token = localStorage.getItem("studentToken");

return token ? children : <Navigate to="/login" />;
}

function App() {
return ( <BrowserRouter> <nav className="navbar"> <h2 className="logo">College CMS</h2>


    <div className="nav-links">
      <Link to="/">Home</Link>
      <Link to="/student">Student</Link>
      <Link to="/track">Track Complaint</Link>
      <Link to="/admin">Admin</Link>
      <Link to="/register">Register</Link>
      <Link to="/login">Student Login</Link>
      <Link to="/dashboard">Student Dashboard</Link>
    </div>
  </nav>

  <Routes>
    <Route
      path="/"
      element={
        <div className="home">
          <h1>College Complaint Management System</h1>

          <p>
            Welcome to our College Complaint Management System.
            Students can submit their complaints and track their
            complaint status easily.
          </p>

          <div className="home-buttons">
            <Link to="/student">Submit Complaint</Link>
            <Link to="/track">Track Complaint</Link>
          </div>

          <div className="home-info">
            <div>
              <h3>Submit Complaint</h3>
              <p>Submit your college-related problems easily.</p>
            </div>

            <div>
              <h3>Track Complaint</h3>
              <p>Check the current status of your complaint.</p>
            </div>

            <div>
              <h3>Admin Dashboard</h3>
              <p>Manage and update student complaints.</p>
            </div>

            <div>
              <h3>Student Dashboard</h3>
              <p>View your profile and submitted complaints.</p>
              <Link to="/dashboard">Open Dashboard</Link>
            </div>
          </div>
        </div>
      }
    />

    <Route
      path="/student"
      element={
        <ProtectedRoute>
          <Student />
        </ProtectedRoute>
      }
    />

    <Route
      path="/track"
      element={
        <ProtectedRoute>
          <TrackComplaint />
        </ProtectedRoute>
      }
    />

    <Route path="/admin" element={<Admin />} />

    <Route path="/register" element={<StudentRegister />} />

    <Route path="/login" element={<StudentLogin />} />

    <Route
      path="/dashboard"
      element={
        <ProtectedRoute>
          <StudentDashboard />
        </ProtectedRoute>
      }
    />
  </Routes>
</BrowserRouter>


);
}

export default App;
