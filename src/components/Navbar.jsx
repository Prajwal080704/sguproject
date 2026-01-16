import { NavLink } from "react-router-dom";
import {
  Home,
  Briefcase,
  MessageSquare,
  MoreHorizontal,
  Bell
} from "lucide-react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      
      <div className="navbar-left">
        <img
          src="https://via.placeholder.com/40"
          alt="SGU Logo"
          className="logo"
        />
        <span className="app-name">SGU Placements</span>
      </div>

      
      <div className="navbar-center">
        <NavLink to="/student" className="nav-link">
          <Home size={18} /> Home
        </NavLink>

        <NavLink to="/student/jobs" className="nav-link">
          <Briefcase size={18} /> Jobs
        </NavLink>

        <NavLink to="/student/messages" className="nav-link">
          <MessageSquare size={18} /> Messages
        </NavLink>

        <NavLink to="/student/more" className="nav-link">
          <MoreHorizontal size={18} /> More
        </NavLink>
      </div>

     
      <div className="navbar-right">
        <Bell size={20} className="icon" />
        <img
          src="https://via.placeholder.com/36"
          alt="Profile"
          className="profile-pic"
        />
      </div>
    </nav>
  );
};

export default Navbar;
