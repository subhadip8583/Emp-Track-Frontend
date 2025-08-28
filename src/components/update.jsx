import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function UpdatePerformance() {
  const { id } = useParams(); // employeeId from URL
  const navigate = useNavigate();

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

  const [loading, setLoading] = useState(true);

  // 🔹 Fetch employee performance by ID
  useEffect(() => {
    const fetchPerformance = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_BACKEND_URL}/api/performance/${id}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: localStorage.getItem("authToken"),
            },
          }
        );

        const data = await response.json();
        if (!response.ok)
          throw new Error(data.message || "Failed to load performance");

        // Pre-fill form values
        setAttendancePercent(data.metrics.attendancePercent || "");
        setUsedPaidOrSickLeaves(data.metrics.usedPaidOrSickLeaves || "");
        setUnexcusedAbsences(data.metrics.unexcusedAbsences || "");
        setDaysLate(data.metrics.daysLate || "");
        setClientFeedback(data.metrics.clientFeedback || "");
        setDailyTaskPct(data.metrics.dailyTaskPct || "");
        setWeeklyTaskPct(data.metrics.weeklyTaskPct || "");
        setTeamSupport(data.metrics.teamSupport || "");
        setUpskilled(data.metrics.upskilled || false);
        setExtraWork(data.metrics.extraWork || false);
        setClientLostDueToMistake(data.metrics.clientLostDueToMistake || false);
        setNotes(data.notes || "");
      } catch (error) {
        console.error("Error loading performance:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPerformance();
  }, [id]);

  // 🔹 Handle Update
  const handleUpdate = async (e) => {
    e.preventDefault();

    const year = new Date().getFullYear();
    const month = new Date().getMonth() + 1; // 1-12

    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/performance`,
        {
          method: "POST", // use PUT for update
          headers: {
            "Content-Type": "application/json",
            Authorization: localStorage.getItem("authToken"),
          },
          body: JSON.stringify({
            employee: id,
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
        }
      );

      const data = await response.json();
      if (!response.ok)
        throw new Error(data.message || "Failed to update performance");

      alert("Performance updated successfully!");
      navigate("/"); // go back to home after update
    } catch (error) {
      console.error("Update error:", error);
      alert(error.message);
    }
  };

  if (loading) return <p className="text-white text-center">Loading...</p>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f172a] text-white p-6">
      <form
        onSubmit={handleUpdate}
        className="bg-[#1e293b] p-6 rounded-2xl shadow-lg w-full max-w-2xl space-y-4"
      >
        <h2 className="text-2xl font-bold text-blue-400 mb-4">
          Update Performance
        </h2>

        {/* Metrics Inputs */}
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

        {/* Checkboxes */}
        <div className="flex flex-wrap gap-4">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={upskilled}
              onChange={(e) => setUpskilled(e.target.checked)}
            />{" "}
            Upskilled
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={extraWork}
              onChange={(e) => setExtraWork(e.target.checked)}
            />{" "}
            Extra Work
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={clientLostDueToMistake}
              onChange={(e) => setClientLostDueToMistake(e.target.checked)}
            />{" "}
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
          className="w-full bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-md font-medium transition"
        >
          Update Performance
        </button>
      </form>
    </div>
  );
}
