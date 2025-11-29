import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home/Home';
import Login from './components/Login/Login';
import FacultyLogin from './components/FacultyLogin/FacultyLogin';
import NonTeachingLogin from './components/NonTeachingLogin/NonTeachingLogin';
import AdminLogin from './components/Admin/AdminLogin';
import AdminDashboard from './components/Admin/AdminDashboard';
import Dashboard from './components/Dashboard/Dashboard';
import Attendance from './components/Attendance/Attendance';
import FacultyDashboard from './components/FacultyDashboard/FacultyDashboard';
import ClassesToday from './components/FacultyClasses/ClassesToday';
import StudentsAssigned from './components/FacultyStudents/StudentsAssigned';
import AssignmentsReview from './components/FacultyAssignmentsReview/AssignmentsReview';
import ResearchPapers from './components/FacultyResearch/ResearchPapers';
import NonTeachingDashboard from './components/NonTeachingDashboard/NonTeachingDashboard';
import TechnicianDashboard from './components/TechnicianDashboard/TechnicianDashboard';
import Cgpa from './components/Cgpa/Cgpa';
import Exams from './components/Exams/Exams';
import Assignments from './components/Assignments/Assignments';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/faculty-login" element={<FacultyLogin />} />
        <Route path="/nt-login" element={<NonTeachingLogin />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/cgpa" element={<Cgpa />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/exams" element={<Exams />} />
        <Route path="/assignments" element={<Assignments />} />
        <Route path="/faculty-dashboard" element={<FacultyDashboard />} />
        <Route path="/faculty/classes" element={<ClassesToday />} />
        <Route path="/faculty/students" element={<StudentsAssigned />} />
        <Route path="/faculty/assignments-review" element={<AssignmentsReview />} />
        <Route path="/faculty/research" element={<ResearchPapers />} />
        <Route path="/non-teaching-dashboard" element={<NonTeachingDashboard />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/technician-dashboard" element={<TechnicianDashboard />} />
        {/* Add routes for other specific non-teaching roles if needed, like vigilance */}
      </Routes>
    </Router>
  );
}

export default App;