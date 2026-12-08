import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function RegisterPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "customer",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/users/register",
        formData
      );

      alert(response.data.message);
      navigate("/login");
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Registration Failed");
    }
  };

  return (
    <div className="p-5 max-w-md">
      <h1 className="text-2xl font-bold mb-4">
        Register
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-3"
      >
        <input
          type="text"
          name="name"
          placeholder="Name"
          required
          className="border p-2 w-full"
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          required
          className="border p-2 w-full"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          required
          className="border p-2 w-full"
          onChange={handleChange}
        />

        <select
          name="role"
          value={formData.role}
          className="border p-2 w-full"
          onChange={handleChange}
        >
          <option value="customer">
            Customer
          </option>

          <option value="farmer">
            Farmer
          </option>
        </select>

        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Register
        </button>
      </form>
    </div>
  );
}

export default RegisterPage;