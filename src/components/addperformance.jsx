import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function AddPerformance() {
  const navigate = useNavigate();
  const { id } = useParams(); // Get employee ID from URL
  const [employeeId, setEmployeeId] = useState(id || "");
  const [year, setYear] = useState(new Date().getFullYear());
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [attendancePercent, setAttendancePercent] = useState("");
  const [usedPaidOrSickLeaves, setUsedPaidOrSickLeaves] = useState("");
  const [unexcusedAbsences, setUnexcusedAbsences] = useState("");
  const [daysLate, setDaysLate] = useState("");
  const [clientFeedback, setClientFeedback] = useState("");
  const [dailyTaskPct, setDailyTaskPct] = useState("");
  const [weeklyTaskPct, setWeeklyTaskPct] = useState("");
  const [teamSupport, setTeamSupport] = useState("");
  const [upskilled, setUpskilled] = useState(false);
  const [extraWork, setExtraWork] = useState(false);
  const [clientLostDueToMistake, setClientLostDueToMistake] = useState(false);
  const [notes, setNotes] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      // Always fetch the latest token from localStorage
      const token = localStorage.getItem("authToken");

      if (!token) {
        throw new Error("No token found. Please log in again.");
      }

      const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/performance`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify({
          employee: employeeId,
          year,
          month,
          metrics: {
            attendancePercent: Number(attendancePercent),
            usedPaidOrSickLeaves: Number(usedPaidOrSickLeaves),
            unexcusedAbsences: Number(unexcusedAbsences),
            daysLate: Number(daysLate),
            clientFeedback,
            dailyTaskPct: Number(dailyTaskPct),
            weeklyTaskPct: Number(weeklyTaskPct),
            teamSupport,
            upskilled,
            extraWork,
            clientLostDueToMistake,
          },
          notes,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to add performance");
      }

      setMessage("✅ Performance added successfully!");
      navigate("/viewScore/" + employeeId);
    } catch (err) {
      setMessage(`❌ Error: ${err.message}`);
    } finally {
      setLoading(false);
      // Reset form
      setYear(new Date().getFullYear());
      setMonth(new Date().getMonth() + 1);
      setAttendancePercent("");
      setUsedPaidOrSickLeaves("");
      setUnexcusedAbsences("");
      setDaysLate("");
      setClientFeedback("");
      setDailyTaskPct("");
      setWeeklyTaskPct("");
      setTeamSupport("");
      setUpskilled(false);
      setExtraWork(false);
      setClientLostDueToMistake(false);
      setNotes("");
    }
  };

  useEffect(() => {
    checkIsLoggedIn();
  }, []);

  return (
    <div className="bg-[#0f172a] min-h-screen flex justify-center items-center text-white">
      <div className="bg-[#1e293b] w-[600px] rounded-2xl shadow-xl p-6 overflow-y-auto max-h-[90vh]">
        <h2 className="text-xl font-semibold mb-4 text-center">
          Add Employee Performance
        </h2>

        {message && <p className="text-center mb-3">{message}</p>}

        <form onSubmit={handleSubmit} className="space-y-3">
          {/* Employee ID */}
          <input
            type="text"
            placeholder="Employee ID"
            value={employeeId}
            disabled={true}
            required
            className="w-full bg-[#0f172a] px-3 py-2 rounded-lg border border-gray-700"
          />

          {/* Year & Month */}
          <div className="flex gap-3">
            <input
              type="number"
              placeholder="Year"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              required
              className="w-1/2 bg-[#0f172a] px-3 py-2 rounded-lg border border-gray-700"
            />
            <input
              type="number"
              placeholder="Month"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              required
              className="w-1/2 bg-[#0f172a] px-3 py-2 rounded-lg border border-gray-700"
            />
          </div>

          {/* Metrics */}
          <input
            type="number"
            placeholder="Attendance %"
            value={attendancePercent}
            onChange={(e) => setAttendancePercent(e.target.value)}
            className="w-full bg-[#0f172a] px-3 py-2 rounded-lg border border-gray-700"
          />

          <input
            type="number"
            placeholder="Paid/Sick Leaves"
            value={usedPaidOrSickLeaves}
            onChange={(e) => setUsedPaidOrSickLeaves(e.target.value)}
            className="w-full bg-[#0f172a] px-3 py-2 rounded-lg border border-gray-700"
          />

          <input
            type="number"
            placeholder="Unexcused Absences"
            value={unexcusedAbsences}
            onChange={(e) => setUnexcusedAbsences(e.target.value)}
            className="w-full bg-[#0f172a] px-3 py-2 rounded-lg border border-gray-700"
          />

          <input
            type="number"
            placeholder="Days Late"
            value={daysLate}
            onChange={(e) => setDaysLate(e.target.value)}
            className="w-full bg-[#0f172a] px-3 py-2 rounded-lg border border-gray-700"
          />

          <input
            type="text"
            placeholder="Client Feedback good/bad"
            value={clientFeedback}
            onChange={(e) => setClientFeedback(e.target.value)}
            className="w-full bg-[#0f172a] px-3 py-2 rounded-lg border border-gray-700"
          />

          <input
            type="number"
            min={0}
            max={100}
            placeholder="Daily Task %"
            value={dailyTaskPct}
            onChange={(e) => setDailyTaskPct(e.target.value)}
            className="w-full bg-[#0f172a] px-3 py-2 rounded-lg border border-gray-700"
          />

          <input
            type="number"
            min={0}
            max={100}
            placeholder="Weekly Task %"
            value={weeklyTaskPct}
            onChange={(e) => setWeeklyTaskPct(e.target.value)}
            className="w-full bg-[#0f172a] px-3 py-2 rounded-lg border border-gray-700"
          />

          <input
            type="text"
            placeholder="Team Support"
            value={teamSupport}
            onChange={(e) => setTeamSupport(e.target.value)}
            className="w-full bg-[#0f172a] px-3 py-2 rounded-lg border border-gray-700"
          />

          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={upskilled}
                onChange={(e) => setUpskilled(e.target.checked)}
              />
              Upskilled
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={extraWork}
                onChange={(e) => setExtraWork(e.target.checked)}
              />
              Extra Work
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={clientLostDueToMistake}
                onChange={(e) => setClientLostDueToMistake(e.target.checked)}
              />
              Client Lost Due to Mistake
            </label>
          </div>

          {/* Notes */}
          <textarea
            placeholder="Notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full bg-[#0f172a] px-3 py-2 rounded-lg border border-gray-700"
          />

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 transition px-3 py-2 rounded-lg font-semibold"
          >
            {loading ? "Submitting..." : "Submit Performance"}
          </button>
        </form>
      </div>
    </div>
  );
}
