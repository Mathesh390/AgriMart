import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";

const Navbar = ({ setIsLoggedIn, user }) => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
      await axios.post(
        `${API_URL}/api/users/logout`,
        {},
        { withCredentials: true }
      );
    } catch (err) {
      console.log(err);
    }
    if (setIsLoggedIn) {
      setIsLoggedIn(false);
    }
    navigate("/login");
  };

  const linkClass = ({ isActive }) =>
    isActive
      ? "bg-emerald-800 px-3 py-1.5 rounded-md text-sm font-medium"
      : "hover:bg-emerald-700 px-3 py-1.5 rounded-md text-sm font-medium";

  return (
    <nav className="bg-emerald-600 text-white px-6 py-3 flex flex-wrap justify-between items-center shadow-sm">
      <div className="flex items-center gap-2">
        <span className="text-xl font-bold tracking-tight">AgriMart</span>
        <span className="text-xs bg-emerald-700 px-2 py-0.5 rounded text-emerald-100">
          Fresh Farm Market
        </span>
      </div>

      <div className="flex items-center gap-2">
        <NavLink to="/" className={linkClass}>
          Home
        </NavLink>

        <NavLink to="/products" className={linkClass}>
          Products
        </NavLink>

        <NavLink to="/ai" className={linkClass}>
          AI Assistant
        </NavLink>

        {user?.name && (
          <span className="text-xs bg-emerald-700 px-2.5 py-1 rounded-md ml-2">
            {user.name} ({user.role})
          </span>
        )}

        <button
          type="button"
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 px-3 py-1.5 rounded-md text-sm font-medium ml-1"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
