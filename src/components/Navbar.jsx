const Navbar = () => {
  return (
    <nav className="bg-green-600 text-white p-4 flex justify-between">
      <h1 className="text-2xl font-bold">
        AgriMart
      </h1>

      <div className="space-x-4">
        <button className="hover:bg-green-700">Home</button>
        <button className="hover:bg-green-700">About</button>
        <button className="hover:bg-green-700">Login</button>
      </div>
    </nav>
  );
};

export default Navbar;
