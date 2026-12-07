import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-green-600 text-white p-4 flex justify-between">
      <h1 className="text-2xl font-bold">
        AgriMart
      </h1>

      <div className="space-x-4">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "bg-green-800 px-2 py-1 rounded"
              : "hover:bg-green-700 px-2 py-1 rounded"
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/products"
          className={({ isActive }) =>
            isActive
              ? "bg-green-800 px-2 py-1 rounded"
              : "hover:bg-green-700 px-2 py-1 rounded"
          }
        >
          Products
        </NavLink>

        <NavLink
          to="/ai"
          className={({ isActive }) =>
            isActive
              ? "bg-green-800 px-2 py-1 rounded"
              : "hover:bg-green-700 px-2 py-1 rounded"
          }
        >
          AI Assistant
        </NavLink>

        <NavLink
          to="/login"
          className={({ isActive }) =>
            isActive
              ? "bg-green-800 px-2 py-1 rounded"
              : "hover:bg-green-700 px-2 py-1 rounded"
          }
        >
          Login
        </NavLink>

        <NavLink
          to="/register"
          className={({ isActive }) =>
            isActive
              ? "bg-green-800 px-2 py-1 rounded"
              : "hover:bg-green-700 px-2 py-1 rounded"
          }
        >
          Register
        </NavLink>

      </div>
    </nav>
  );
};

export default Navbar;