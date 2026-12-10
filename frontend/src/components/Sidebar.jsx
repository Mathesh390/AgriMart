import { NavLink } from "react-router-dom";

const Sidebar = ({ user }) => {
  const isFarmer = user?.role === "farmer" || user?.role === "admin";
  const linkClass = ({ isActive }) =>
    isActive
      ? "block bg-emerald-600 text-white px-3 py-2 rounded-md text-sm font-medium"
      : "block px-3 py-2 rounded-md text-sm text-gray-700 hover:bg-gray-200";

  return (
    <aside className="w-56 bg-white border-r min-h-full p-4 hidden md:block">
      <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4 px-3">
        Menu
      </h2>

      <ul className="space-y-1.5">
        <li>
          <NavLink to="/" className={linkClass}>
            Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink to="/products" className={linkClass}>
            Products Store
          </NavLink>
        </li>
        <li>
          <NavLink to="/orders" className={linkClass}>
            {isFarmer ? "Orders" : "My Orders"}
          </NavLink>
        </li>
        <li>
          <NavLink to="/farmers" className={linkClass}>
            Farmers
          </NavLink>
        </li>
        {isFarmer && (
          <>
            <li>
              <NavLink to="/customers" className={linkClass}>
                Customers
              </NavLink>
            </li>
            <li>
              <NavLink to="/farmer-summary" className={linkClass}>
                Monthly Summary
              </NavLink>
            </li>
          </>
        )}
        <li>
          <NavLink to="/ai" className={linkClass}>
            AI Assistant
          </NavLink>
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;
