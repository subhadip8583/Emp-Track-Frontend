import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  RadialBarChart,
  RadialBar,
  ResponsiveContainer,
  PolarAngleAxis,
} from "recharts";

export default function ViewScore() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [metrics, setMetrics] = useState(null);
  const [computed, setComputed] = useState(null);

  const getScore = async () => {
    try {
      const token = localStorage.getItem("authToken");
      if (!token) throw new Error("No token found. Please log in again.");

      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/performance/${id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: token,
          },
        }
      );

      const result = await response.json();
      if (!response.ok)
        throw new Error(result.message || "Failed to fetch score");

      setMetrics(result.metrics);
      setComputed(result.computed);
    } catch (err) {
      console.error(`Error: ${err.message}`);
      setMetrics(null);
    }
  };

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

  useEffect(() => {
    getScore();
  }, [id]);

  useEffect(() => {
    checkIsLoggedIn();
  }, []);

  if (!metrics || !computed) {
    return (
      <div className="flex items-center justify-center min-h-screen text-white bg-[#0f172a]">
        <p>Loading...</p>
      </div>
    );
  }

  // Chart Data
  const performanceBars = [
    { name: "Attendance %", value: metrics.attendancePercent },
    { name: "Daily Tasks %", value: metrics.dailyTaskPct },
    { name: "Weekly Tasks %", value: metrics.weeklyTaskPct },
  ];

  const leavesBars = [
    { name: "Paid/Sick Leaves", value: metrics.usedPaidOrSickLeaves },
    { name: "Unexcused Absences", value: metrics.unexcusedAbsences },
    { name: "Days Late", value: metrics.daysLate },
  ];

  const boolPieData = [
    { name: "Upskilled", value: metrics.upskilled ? 1 : 0 },
    { name: "Extra Work", value: metrics.extraWork ? 1 : 0 },
    { name: "Client Lost", value: metrics.clientLostDueToMistake ? 1 : 0 },
  ];

  // Normalize score for circle (0–120 => percentage)
  const scorePercent = Math.round((computed.score / 120) * 100);

  // Dynamic color
  const getColor = (score) => {
    if (score <= 40) return "#ef4444"; // red
    if (score <= 70) return "#facc15"; // yellow
    return "#22c55e"; // green
  };

  const scoreData = [
    {
      name: "Score",
      value: scorePercent, // percentage value
      fill: getColor(scorePercent),
    },
  ];

  const COLORS = ["#22c55e", "#3b82f6", "#ef4444"];

  return (
    <div className="flex flex-col items-center min-h-screen bg-[#0f172a] text-white p-4 sm:p-8">
      {/* Header */}
      <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-blue-400 text-center">
        Performance Report
      </h1>

      {/* Computed Score + Graph */}
      <div className="bg-[#1e293b] p-6 rounded-2xl shadow-lg w-full max-w-5xl mb-8 flex flex-col lg:flex-row justify-between items-center gap-6">
        <div className="flex-1 w-full">
          <h2 className="text-lg sm:text-xl font-semibold border-b border-gray-600 pb-2 mb-4">
            Computed Performance
          </h2>
          <div className="flex flex-col gap-2 text-gray-300 text-base sm:text-lg">
            <p>
              Score:{" "}
              <span className="font-bold text-white">{computed.score}</span>
            </p>
            <p>
              Deduction:{" "}
              <span className="font-bold text-red-400">
                {computed.deductionPct}%
              </span>
            </p>
            <p>
              Take Home:{" "}
              <span className="font-bold text-green-400">
                {computed.takeHome}
              </span>
            </p>
          </div>
        </div>

        {/* Score Chart (Responsive) */}
        <div className="w-full lg:w-[300px] h-[250px]">
          <ResponsiveContainer>
            <RadialBarChart
              innerRadius="70%"
              outerRadius="100%"
              barSize={20}
              data={scoreData}
              startAngle={180}
              endAngle={-180}
            >
              <PolarAngleAxis
                type="number"
                domain={[0, 100]}
                angleAxisId={0}
                tick={false}
              />
              <RadialBar
                minAngle={15}
                background
                clockWise
                dataKey="value"
                cornerRadius={10}
              />
              <text
                x="50%"
                y="50%"
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-xl font-bold fill-white"
              >
                {computed.score}/120
              </text>
            </RadialBarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-6xl">
        {/* Performance Percentages */}
        <div className="bg-[#1e293b] p-6 rounded-2xl shadow-lg w-full">
          <h3 className="text-lg font-semibold mb-4">Performance %</h3>
          <div className="w-full h-[300px]">
            <ResponsiveContainer>
              <BarChart data={performanceBars}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="name" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip />
                <Bar dataKey="value" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Leaves & Absences */}
        <div className="bg-[#1e293b] p-6 rounded-2xl shadow-lg w-full">
          <h3 className="text-lg font-semibold mb-4">Leaves & Absences</h3>
          <div className="w-full h-[300px]">
            <ResponsiveContainer>
              <BarChart data={leavesBars}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="name" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip />
                <Bar dataKey="value" fill="#facc15" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Boolean Metrics (Pie) */}
        <div className="bg-[#1e293b] p-6 rounded-2xl shadow-lg w-full">
          <h3 className="text-lg font-semibold mb-4">Other Contributions</h3>
          <div className="w-full h-[300px]">
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={boolPieData}
                  cx="50%"
                  cy="50%"
                  outerRadius="80%"
                  label
                  dataKey="value"
                >
                  {boolPieData.map((_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Go Home Button */}
      <button
        onClick={() => navigate("/")}
        className="mt-10 bg-blue-500 hover:bg-blue-600 px-6 py-2 rounded-lg shadow-lg"
      >
        Go Home
      </button>
    </div>
  );
}
