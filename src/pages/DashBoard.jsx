import ProductCard from "../components/ProductCard";
import OrdersCounter from "../components/OrdersCounter";
import SearchProduct from "../components/SearchProduct";
import ActivityChat from "../components/ui/ActivityChat";

const DashBoard = () => {
  return (
    <div className="flex-1 bg-gray-100 p-5">
      <h1 className="text-3xl font-bold mb-5">AgriMart Dashboard</h1>

      <div className="grid md:grid-cols-4 gap-4 mb-6">
        <div className="bg-green-500 text-white p-4 rounded">
          Total Products : 50
        </div>

        <div className="bg-blue-500 text-white p-4 rounded">
          Farmers : 25
        </div>

        <div className="bg-orange-500 text-white p-4 rounded">
          Orders : 120
        </div>

        <div className="bg-purple-500 text-white p-4 rounded">
          Revenue : ₹75,000
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <ProductCard
          productName="Tomato"
          category="Vegetable"
          price="50"
          quantity="100"
        />

        <ProductCard
          productName="Onion"
          category="Vegetable"
          price="70"
          quantity="80"
        />

        <ProductCard
          productName="Potato"
          category="Vegetable"
          price="35"
          quantity="120"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <OrdersCounter />
        <SearchProduct />
      </div>

      <ActivityChat />
    </div>
  );
};

export default DashBoard;