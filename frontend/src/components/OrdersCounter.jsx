import { useState } from "react";

const OrdersCounter = () => {
  const [count, setCount] = useState(120);

  return (
    <div className="bg-white shadow-md p-4 rounded">

      <h2 className="font-bold bg-red-500 text-white p-2">
        Orders Counter
      </h2>

      <h3 className="text-2xl mt-4">
        Orders : {count}
      </h3>

      <button
        className="bg-blue-500 text-white px-4 py-2 mt-4 w-full"
        onClick={() => setCount(count + 1)}
      >
        Increment
      </button>

      <button
        className="bg-red-500 text-white px-4 py-2 mt-2 w-full"
        onClick={() => setCount(count - 1)}
      >
        Decrement
      </button>

    </div>
  );
};

export default OrdersCounter;