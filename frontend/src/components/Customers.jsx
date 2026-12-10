import { useState } from "react";

const initialCustomers = [
  { id: 1, name: "Arun Kumar", email: "arun@example.com", city: "Chennai", orders: 5 },
  { id: 2, name: "Priya Devi", email: "priya@example.com", city: "Madurai", orders: 3 },
  { id: 3, name: "Karthik Raj", email: "karthik@example.com", city: "Coimbatore", orders: 7 },
];

function Customers() {
  const [customers] = useState(initialCustomers);

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-2xl font-bold">Customers ({customers.length})</h1>

      <div className="bg-white rounded border overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 border-b">
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">City</th>
              <th className="p-3">Total Orders</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer) => (
              <tr key={customer.id} className="border-b">
                <td className="p-3 font-medium">{customer.name}</td>
                <td className="p-3">{customer.email}</td>
                <td className="p-3">{customer.city}</td>
                <td className="p-3">{customer.orders}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Customers;
