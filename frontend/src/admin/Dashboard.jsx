import { NavLink, useNavigate } from "react-router-dom"; // Link ki jagah NavLink use kiya
import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [projects, setProjects] = useState([]);
  const navigate = useNavigate();

  // Projects Fetching
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/projects")
      .then((res) => setProjects(res.data))
      .catch((err) => console.log(err));
  }, []);

  // Auth Check
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/admin");
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  // Common CSS for Sidebar Buttons
  const navLinkStyles = ({ isActive }) => 
    `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 border ${
      isActive 
        ? "bg-cyan-500 text-black border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.3)] font-bold" 
        : "text-gray-400 border-transparent hover:bg-gray-800 hover:border-gray-700 hover:text-white"
    }`;

  return (
    <div className="flex min-h-screen bg-gray-950 text-white font-sans">
      
      {/* SIDEBAR */} 
      <aside className="w-72 bg-gray-900 border-r border-gray-800 p-6 flex flex-col">
        <div className="mb-10 px-2">
          <h2 className="text-2xl font-black tracking-tighter text-white">
            ADMIN<span className="text-cyan-500">PORTFOLIO</span>
          </h2>
        </div>

        <nav className="flex flex-col gap-3">
          {/* Dashboard Link */}
          <NavLink to="/admin/dashboard" className={navLinkStyles}>
            <span className="text-xl">📊</span>
            Dashboard
          </NavLink>

          {/* Manage Projects Link */}
          <NavLink to="/admin/projects" className={navLinkStyles}>
            <span className="text-xl">📁</span>
            Manage Projects
          </NavLink>
        </nav>

        {/* Logout Button */}
        <div className="mt-auto pt-6 border-t border-gray-800">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 hover:text-red-500 transition-all border border-transparent hover:border-red-500/20"
          >
            <span>🚪</span>
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-10 overflow-y-auto">
        <header className="mb-12">
          <h1 className="text-4xl font-extrabold tracking-tight">Overview</h1>
          <p className="text-gray-400 mt-2 text-lg">Welcome back, Admin 👋</p>
        </header>

        {/* CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="group bg-gray-900 p-8 rounded-2xl border border-gray-800 hover:border-cyan-500/50 transition-all duration-300 shadow-sm">
            <h2 className="text-gray-500 font-semibold uppercase tracking-wider text-sm">Total Projects</h2>
            <p className="text-6xl font-black text-cyan-400 mt-4 group-hover:scale-110 transition-transform origin-left">
              {projects.length}
            </p>
          </div>

          <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800 hover:border-green-500/50 transition-all duration-300">
            <h2 className="text-gray-500 font-semibold uppercase tracking-wider text-sm">Portfolio Status</h2>
            <div className="flex items-center gap-3 mt-4">
              <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
              <p className="text-3xl text-green-400 font-bold">Active</p>
            </div>
          </div>

          <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800 hover:border-purple-500/50 transition-all duration-300">
            <h2 className="text-gray-500 font-semibold uppercase tracking-wider text-sm">Tech Stack</h2>
            <p className="text-3xl text-purple-400 font-bold mt-4">MERN Stack</p>
          </div>

        </div>
      </main>

    </div>
  );
}

export default Dashboard;