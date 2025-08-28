import { useState, useEffect } from "react";
import { User } from "lucide-react";
import { useNavigate } from "react-router";

export default function EmployeeDetailsForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    employeeid: "",
    department: "",
    role: "",
    joinedAt: new Date().toISOString().split("T")[0],
  });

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
      }
    } catch (error) {
      console.error("Error checking login status:", error);
      navigate("/login");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      console.log("Form Submitted:", formData);
      const x = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/employees`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: localStorage.getItem("authToken"),
        },
        body: JSON.stringify(formData),
      });
      const y = await x.json();
      navigate(`/performance/add/${y._id}`);
      setFormData({
        name: "",
        employeeid: "",
        department: "",
        role: "",
        joinedAt: new Date().toISOString().split("T")[0],
      });
    } catch (error) {
      console.error("Error submitting form:", error);
      setFormData({
        name: "",
        employeeid: "",
        department: "",
        role: "",
        joinedAt: new Date().toISOString().split("T")[0],
      });
    }
  };

  useEffect(() => {
    checkIsLoggedIn();
  }, []);

  return (
    <div className="bg-[#0f172a] min-h-screen flex justify-center items-center text-white">
      <form
        onSubmit={handleSubmit}
        className="bg-[#1e293b] w-[700px] rounded-2xl shadow-xl p-6"
      >
        {/* Header */}
        <div className="flex items-center gap-2 mb-6 border-b border-gray-600 pb-3">
          <User className="text-blue-400" />
          <h2 className="text-lg font-semibold">Employee Details</h2>
        </div>

        {/* Form Grid */}
        <div className="grid grid-cols-2 gap-6">
          {/* Employee Name */}
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Employee Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full bg-[#0f172a] text-white px-3 py-2 rounded-lg border border-gray-700"
              required
            />
          </div>

          {/* Employee ID */}
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Employee ID
            </label>
            <input
              type="text"
              name="employeeid"
              value={formData.employeeid}
              onChange={handleChange}
              className="w-full bg-[#0f172a] text-white px-3 py-2 rounded-lg border border-gray-700"
              required
            />
          </div>

          {/* Department */}
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Department
            </label>
            <input
              type="text"
              name="department"
              value={formData.department}
              onChange={handleChange}
              className="w-full bg-[#0f172a] text-white px-3 py-2 rounded-lg border border-gray-700"
              required
            />
          </div>

          {/* Role */}
          <div>
            <label className="block text-sm text-gray-400 mb-1">Role</label>
            <input
              type="text"
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full bg-[#0f172a] text-white px-3 py-2 rounded-lg border border-gray-700"
              required
            />
          </div>

          {/* Month */}
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Joining Date
            </label>
            <input
              type="date"
              name="joinedAt"
              value={formData.joinedAt}
              onChange={handleChange}
              className="w-full bg-[#0f172a] text-white px-3 py-2 rounded-lg border border-gray-700"
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="mt-6 flex justify-end">
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg shadow-lg"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}
