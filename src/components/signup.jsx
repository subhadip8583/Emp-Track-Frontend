import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function RegisterForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "employee",
  });

  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/auth/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const result = await response.json();

      if (response.ok) {
        setMessage("✅ Registration successful!");

        // If backend sends token, store it
        if (result.token) {
          localStorage.setItem("token", result.token);
          console.log("Token saved to localStorage:", result.token);
        }

        // Redirect to home after success
        navigate("/");
      } else {
        setMessage(`❌ Error: ${result.message || "Registration failed"}`);
      }
    } catch (error) {
      console.error("Error:", error);
      setMessage("❌ Something went wrong!");
    }
  };

  return (
    <div className="bg-[#0f172a] min-h-screen flex justify-center items-center text-white">
      <div className="bg-[#1e293b] w-[500px] rounded-2xl shadow-xl p-6">
        {/* Header */}
        <h2 className="text-lg font-semibold mb-6 border-b border-gray-600 pb-3">
          Register User
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full bg-[#0f172a] text-white px-3 py-2 rounded-lg border border-gray-700"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full bg-[#0f172a] text-white px-3 py-2 rounded-lg border border-gray-700"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full bg-[#0f172a] text-white px-3 py-2 rounded-lg border border-gray-700"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">Role</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full bg-[#0f172a] text-white px-3 py-2 rounded-lg border border-gray-700"
            >
              <option value="employee">Employee</option>
              <option value="manager">Manager</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded-lg font-semibold"
          >
            Register
          </button>
        </form>

        {/* Message */}
        {message && (
          <p className="mt-4 text-center text-sm text-gray-300">{message}</p>
        )}

        {/* Login link */}
        <p className="text-sm text-gray-400 mt-4 text-center">
          Already have an account?{" "}
          <button
            onClick={() => navigate("/login")}
            className="text-blue-400 hover:underline"
          >
            Login
          </button>
        </p>
      </div>
    </div>
  );
}
