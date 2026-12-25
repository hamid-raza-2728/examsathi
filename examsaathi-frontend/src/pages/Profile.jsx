import { useEffect, useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { LayoutDashboard, LogOut, Save, UserRound } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const inputClass =
  "w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

function formatDate(value) {
  if (!value) return "-";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "-" : date.toLocaleString("en-IN");
}

function Profile() {
  const { user, isLoggedIn, authLoading, logout, updateProfile, fetchMyAttempts } = useAuth();
  const location = useLocation();

  const [form, setForm] = useState({
    name: "",
    studentClass: "",
    stream: "",
    board: "",
    phone: "",
  });
  const [attempts, setAttempts] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || "",
        studentClass: user.studentClass || "",
        stream: user.stream || "",
        board: user.board || "",
        phone: user.phone || "",
      });
    }
  }, [user]);

  useEffect(() => {
    if (!isLoggedIn) return;
    let cancelled = false;
    fetchMyAttempts()
      .then((data) => {
        if (!cancelled) setAttempts(data || []);
      })
      .catch(() => {
        if (!cancelled) setAttempts([]);
      });
    return () => {
      cancelled = true;
    };
  }, [fetchMyAttempts, isLoggedIn]);

  if (authLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="font-semibold text-gray-600">Loading your data...</p>
      </div>
    );
  }

  if (!isLoggedIn) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  const update = (field) => (event) =>
    setForm((prev) => ({ ...prev, [field]: event.target.value }));

  const handleSave = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");
    setSaving(true);
    try {
      await updateProfile({
        name: form.name,
        studentClass: form.studentClass || null,
        stream: form.studentClass === "12" ? form.stream || null : null,
        board: form.board || null,
        phone: form.phone || null,
      });
      setMessage("Profile save ho gaya.");
    } catch (err) {
      setError(err.message || "Profile save nahi ho paya.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-[70vh] bg-gray-50 px-4 py-10">
      <div className="mx-auto w-full max-w-3xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-xl font-bold text-white">
              {user.name?.charAt(0)?.toUpperCase() || <UserRound size={24} />}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-blue-950">{user.name}</h1>
              <p className="text-sm text-gray-500">{user.email}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              <LayoutDashboard size={16} /> My Dashboard
            </Link>
            <button
              onClick={logout}
              className="flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 cursor-pointer"
            >
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-1 text-lg font-bold text-blue-950">My saved data</h2>
          <p className="mb-5 text-sm text-gray-500">
            Ye details tumhare account me save hain aur login karne par wapas mil jati hain.
          </p>

          <dl className="mb-6 grid gap-3 text-sm sm:grid-cols-2">
            <div className="rounded-lg bg-gray-50 px-4 py-3">
              <dt className="text-gray-500">Class &amp; Stream</dt>
              <dd className="font-semibold text-gray-800">
                {user.studentClass
                  ? `Class ${user.studentClass}${user.studentClass === "12" && user.stream ? ` · ${user.stream.charAt(0).toUpperCase() + user.stream.slice(1)}` : ""}`
                  : "-"}
              </dd>
            </div>
            <div className="rounded-lg bg-gray-50 px-4 py-3">
              <dt className="text-gray-500">Board</dt>
              <dd className="font-semibold text-gray-800">{user.board || "-"}</dd>
            </div>
            <div className="rounded-lg bg-gray-50 px-4 py-3">
              <dt className="text-gray-500">Mobile</dt>
              <dd className="font-semibold text-gray-800">{user.phone || "-"}</dd>
            </div>
            <div className="rounded-lg bg-gray-50 px-4 py-3">
              <dt className="text-gray-500">Last login</dt>
              <dd className="font-semibold text-gray-800">{formatDate(user.lastLoginAt)}</dd>
            </div>
          </dl>

          {message && (
            <div className="mb-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">{message}</div>
          )}
          {error && (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
          )}

          <form onSubmit={handleSave} className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="profile-name" className="mb-1 block text-sm font-medium text-gray-700">Full name</label>
              <input id="profile-name" required value={form.name} onChange={update("name")} className={inputClass} />
            </div>
            <div>
              <label htmlFor="profile-phone" className="mb-1 block text-sm font-medium text-gray-700">Mobile number</label>
              <input id="profile-phone" type="tel" value={form.phone} onChange={update("phone")} className={inputClass} />
            </div>
            <div>
              <label htmlFor="profile-class" className="mb-1 block text-sm font-medium text-gray-700">Class</label>
              <select id="profile-class" value={form.studentClass} onChange={update("studentClass")} className={inputClass}>
                <option value="">Select</option>
                <option value="10">Class 10</option>
                <option value="12">Class 12</option>
              </select>
            </div>
            <div>
              <label htmlFor="profile-board" className="mb-1 block text-sm font-medium text-gray-700">Board</label>
              <select id="profile-board" value={form.board} onChange={update("board")} className={inputClass}>
                <option value="">Select</option>
                <option value="Bihar Board">Bihar Board</option>
                <option value="CBSE">CBSE</option>
                <option value="Other">Other</option>
              </select>
            </div>
            {form.studentClass === "12" && (
              <div className="sm:col-span-2">
                <label htmlFor="profile-stream" className="mb-1 block text-sm font-medium text-gray-700">
                  Stream (Class 12)
                </label>
                <select id="profile-stream" value={form.stream} onChange={update("stream")} className={inputClass}>
                  <option value="">Select stream</option>
                  <option value="science">Science (विज्ञान)</option>
                  <option value="commerce">Commerce (वाणिज्य)</option>
                  <option value="arts">Arts / Humanities (कला)</option>
                </select>
              </div>
            )}
            <button
              type="submit"
              disabled={saving}
              className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50 sm:col-span-2"
            >
              <Save size={16} /> {saving ? "Saving..." : "Save profile"}
            </button>
          </form>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-blue-950">My mock test results</h2>
          {attempts.length === 0 ? (
            <div className="text-sm text-gray-600">
              <p>Abhi koi result save nahi hai.</p>
              <div className="mt-3 flex flex-wrap gap-3">
                <Link to="/class10/bihar/mock-test" className="font-semibold text-blue-600 hover:underline">Class 10 Mock Test</Link>
                <Link to="/class12/bihar/mock-test" className="font-semibold text-blue-600 hover:underline">Class 12 Mock Test</Link>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead>
                  <tr className="border-b text-gray-500">
                    <th className="py-2 pr-3">Subject</th>
                    <th className="py-2 pr-3">Score</th>
                    <th className="py-2 pr-3">Attempted</th>
                    <th className="py-2">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {attempts.map((attempt) => (
                    <tr key={attempt.id} className="border-b last:border-0">
                      <td className="py-2 pr-3 font-medium text-gray-800">{attempt.subjectName || "-"}</td>
                      <td className="py-2 pr-3">{attempt.score} / {attempt.totalQuestions}</td>
                      <td className="py-2 pr-3">{attempt.attemptedQuestions ?? "-"}</td>
                      <td className="py-2">{formatDate(attempt.submittedAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;
