import { useState, useEffect } from "react";
import { useNavigate } from "react-router";

export default function Home() {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);

  const checkIsLoggedIn = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/auth/isLoggedIn`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: localStorage.getItem("authToken"),
          },
        }
      );
      const data = await response.json();
      if (!response.ok || !data.isLoggedIn) {
        navigate("/login");
      } else fetchAllEmployees();
    } catch (error) {
      console.error("Error checking login status:", error);
      navigate("/login");
    }
  };

  const fetchAllEmployees = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/employees`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: localStorage.getItem("authToken"),
          },
        }
      );
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Failed to fetch employees");
      setEmployees(data);
    } catch (error) {
      console.error("Error fetching employees:", error);
      setEmployees([]);
    }
  };

  useEffect(() => {
    checkIsLoggedIn();
  }, []);

  return (
    <div className="flex flex-col items-center min-h-screen bg-[#0f172a] text-white p-6 sm:p-8">
      {/* Header */}
      <h1 className="text-3xl sm:text-4xl font-extrabold mb-6 text-blue-400 drop-shadow-lg">
        Employee Management System
      </h1>

      {/* Add Employee Button */}
      <button
        className="px-6 py-2 mb-8 bg-blue-500 hover:bg-blue-600 active:scale-95 transition rounded-xl shadow-lg text-sm sm:text-base font-semibold"
        onClick={() => navigate("/add")}
      >
        + Add Employee
      </button>

      {/* Employee List */}
      {employees.length > 0 && (
        <div className="w-full max-w-7xl bg-[#1e293b] rounded-2xl shadow-2xl p-6 sm:p-8">
          <h2 className="text-xl sm:text-2xl font-semibold mb-6 border-b border-gray-600 pb-3 text-gray-200">
            Employee Records
          </h2>

          {/* Responsive Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {employees.map((emp, id) => (
              <div
                key={id}
                className="flex flex-col justify-between bg-[#0f172a] rounded-xl shadow-lg p-6 hover:shadow-2xl hover:scale-[1.02] transition"
              >
                {/* Employee Info */}
                <div className="space-y-2 text-sm sm:text-base">
                  <p>
                    <span className="font-semibold">Name:</span>{" "}
                    <span className="text-gray-300">{emp.name}</span>
                  </p>
                  <p>
                    <span className="font-semibold">Employee ID:</span>{" "}
                    <span className="text-gray-300">{emp.employeeid}</span>
                  </p>
                  <p>
                    <span className="font-semibold">Department:</span>{" "}
                    <span className="text-gray-300">{emp.department}</span>
                  </p>
                  <p>
                    <span className="font-semibold">Role:</span>{" "}
                    <span className="text-gray-300">{emp.role}</span>
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 mt-6">
                  <button
                    className="flex-1 bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg text-sm font-medium transition shadow-md"
                    onClick={() => navigate(`/viewScore/${emp._id}`)}
                  >
                    Check Performance
                  </button>
                  <button
                    className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded-lg text-sm font-medium transition shadow-md"
                    onClick={() => navigate(`/update-performance/${emp._id}`)}
                  >
                    Update
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
