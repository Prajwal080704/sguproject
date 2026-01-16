import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Briefcase,
  Users,
  FileText,
  Calendar,
  BarChart,
  MessageSquare,
  Settings,
  LogOut,
} from "lucide-react";
import './Sidebar.css';

const Sidebar = ({ role = "admin" }) => {
  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <img
          src="https://via.placeholder.com/40"
          alt="SGU Logo"
        />
        <span>SGU Placement</span>
      </div>

      {/* Menu */}
      <nav className="sidebar-menu">
        {role === "admin" ? (
          <>
            <NavItem to="/admin" icon={<LayoutDashboard />} label="Dashboard" />
            <NavItem to="/admin/jobs" icon={<Briefcase />} label="Jobs" />
            <NavItem to="/admin/students" icon={<Users />} label="Students" />
            <NavItem to="/admin/applications" icon={<FileText />} label="Applications" />
            <NavItem to="/admin/schedule-drives" icon={<Calendar />} label="Schedule Drives" />
            <NavItem to="/admin/analytics" icon={<BarChart />} label="Analytics" />
          </>
        ) : (
          <>
            <NavItem to="/student" icon={<LayoutDashboard />} label="Home" />
            <NavItem to="/student/jobs" icon={<Briefcase />} label="Jobs" />
            <NavItem to="/student/messages" icon={<MessageSquare />} label="Messages" />
            <NavItem to="/student/settings" icon={<Settings />} label="More" />
          </>
        )}
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        <button className="logout-btn">
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
};

const NavItem = ({ to, icon, label }) => (
  <NavLink to={to} className="sidebar-link">
    {icon}
    <span>{label}</span>
  </NavLink>
);

export default Sidebar;
