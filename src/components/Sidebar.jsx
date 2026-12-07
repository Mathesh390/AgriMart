import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="w-60 bg-gray-200 min-h-screen p-4">
      <h2 className="font-bold text-lg mb-4">
        Menu
      </h2>

      <ul className="space-y-4">

        <li>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "block bg-green-500 text-white p-2 rounded"
                : "block p-2 hover:bg-gray-300"
            }
          >
            Dashboard
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/products"
            className={({ isActive }) =>
              isActive
                ? "block bg-green-500 text-white p-2 rounded"
                : "block p-2 hover:bg-gray-300"
            }
          >
            Products
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/farmers"
            className={({ isActive }) =>
              isActive
                ? "block bg-green-500 text-white p-2 rounded"
                : "block p-2 hover:bg-gray-300"
            }
          >
            Farmers
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/orders"
            className={({ isActive }) =>
              isActive
                ? "block bg-green-500 text-white p-2 rounded"
                : "block p-2 hover:bg-gray-300"
            }
          >
            Orders
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/customers"
            className={({ isActive }) =>
              isActive
                ? "block bg-green-500 text-white p-2 rounded"
                : "block p-2 hover:bg-gray-300"
            }
          >
            Customers
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/ai"
            className={({ isActive }) =>
              isActive
                ? "block bg-green-500 text-white p-2 rounded"
                : "block p-2 hover:bg-gray-300"
            }
          >
            AI Assistant
          </NavLink>
        </li>

      </ul>
    </div>
  );
};

export default Sidebar;