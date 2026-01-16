// App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Login from './pages/Login';
// Example pages
const Home = () => <div className="page-content">Home Page</div>;
const Jobs = () => <div className="page-content">Jobs Page</div>;
const Messages = () => <div className="page-content">Messages Page</div>;
const More = () => <div className="page-content">More Page</div>;
const Students = () => <div className="page-content">Students Page</div>;
const Applications = () => <div className="page-content">Applications Page</div>;
const ScheduleDrives = () => <div className="page-content">Schedule Drives</div>;
const Analytics = () => <div className="page-content">Analytics</div>;
const Settings = () => <div className="page-content">Settings Page</div>;

const App = () => {
  // Mock user role (change to "student" to test student view)
  const role = "admin";

  return (
    <Router>
      <div className="app-container">
        {/* Sidebar */}

        <Sidebar role={role} />

        {/* Main Content */}
        <div className="main-content"  style={{border:"1px solid red"}}>
          {/* Navbar */}
          <Navbar />

          {/* Page Content */}
          <div className="page-wrapper">

            <Routes>


                      <Login index  element={Login}/>

              {role === "admin" ? (
                <>
                  <Route path="/admin" element={<Home />} />
                  <Route path="/admin/jobs" element={<Jobs />} />
                  <Route path="/admin/students" element={<Students />} />
                  <Route path="/admin/applications" element={<Applications />} />
                  <Route path="/admin/schedule-drives" element={<ScheduleDrives />} />
                  <Route path="/admin/analytics" element={<Analytics />} />
                  <Route path="*" element={<Navigate to="/admin" />} />
                </>
              ) : (
                <>
                  <Route path="/student" element={<Home />} />
                  <Route path="/student/jobs" element={<Jobs />} />
                  <Route path="/student/messages" element={<Messages />} />
                  <Route path="/student/settings" element={<Settings />} />
                  <Route path="/student/more" element={<More />} />
                  <Route path="*" element={<Navigate to="/student" />} />
                </>
              )}
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
};

export default App;

