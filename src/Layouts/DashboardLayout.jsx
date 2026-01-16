import Sidebar from "../components/Sidebar";
import { Outlet, useNavigate } from "react-router-dom";

const DashboardLayout = ({ role }) => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar role={role} onLogout={logout} />
      <main style={{ flex: 1, padding: "20px" }}>
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
