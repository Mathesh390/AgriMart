import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-green-600 text-white p-4 flex justify-between">
      <h1 className="text-2xl font-bold">
        AgriMart
      </h1>

      <div className="space-x-4">

        <Link
          to="/"
          className="hover:bg-green-700 px-2 py-1 rounded"
        >
          Home
        </Link>

        <Link
          to="/products"
          className="hover:bg-green-700 px-2 py-1 rounded"
        >
          Products
        </Link>

        <Link
          to="/login"
          className="hover:bg-green-700 px-2 py-1 rounded"
        >
          Login
        </Link>

      </div>
    </nav>
  );
};

export default Navbar;