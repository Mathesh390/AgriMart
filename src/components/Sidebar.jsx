const Sidebar = () => {
  return (
    <div className="w-60 bg-gray-200 min-h-screen p-4">
      <h2 className="font-bold text-lg mb-4">
        Menu
      </h2>

      <ul className="space-y-4">
        <li className="hover:bg-gray-300 p-2 hover:text-2xl">Dashboard</li>
        <li className="hover:bg-gray-300 p-2 hover:text-2xl">Products</li>
        <li className="hover:bg-gray-300 p-2 hover:text-2xl">Farmers</li>
        <li className="hover:bg-gray-300 p-2 hover:text-2xl">Orders</li>
        <li className="hover:bg-gray-300 p-2 hover:text-2xl">Customers</li>
      </ul>
    </div>
  );
};

export default Sidebar;