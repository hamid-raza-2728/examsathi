import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { UserPlus } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const inputClass =
  "w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

function Register() {
  const { register, isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/dashboard";

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    studentClass: "",
    stream: "",
    board: "Bihar Board",
    phone: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (isLoggedIn) return <Navigate to={from} replace />;

  const update = (field) => (event) =>
    setForm((prev) => ({ ...prev, [field]: event.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    if (form.password.length < 6) {
      setError("Password kam se kam 6 characters ka hona chahiye.");
      return;
    }
    setSubmitting(true);
    try {
      await register({
        name: form.name,
        email: form.email,
        password: form.password,
        studentClass: form.studentClass || null,
        stream: form.studentClass === "12" ? form.stream || null : null,
        board: form.board || null,
        phone: form.phone || null,
      });
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || "Sign up failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[70vh] bg-gray-50 px-4 py-10">
      <div className="mx-auto w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
            <UserPlus size={22} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-blue-950">Create account</h1>
            <p className="text-sm text-gray-500">Tumhara data save rahega, results bhi.</p>
          </div>
        </div>

        {error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="register-name" className="mb-1 block text-sm font-medium text-gray-700">
              Full name *
            </label>
            <input id="register-name" required autoComplete="name" value={form.name} onChange={update("name")} placeholder="e.g. Rahul Kumar" className={inputClass} />
          </div>

          <div>
            <label htmlFor="register-email" className="mb-1 block text-sm font-medium text-gray-700">
              Email *
            </label>
            <input id="register-email" type="email" required autoComplete="email" value={form.email} onChange={update("email")} placeholder="you@example.com" className={inputClass} />
          </div>

          <div>
            <label htmlFor="register-password" className="mb-1 block text-sm font-medium text-gray-700">
              Password *
            </label>
            <input id="register-password" type="password" required minLength={6} autoComplete="new-password" value={form.password} onChange={update("password")} placeholder="Minimum 6 characters" className={inputClass} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="register-class" className="mb-1 block text-sm font-medium text-gray-700">
                Class
              </label>
              <select id="register-class" value={form.studentClass} onChange={update("studentClass")} className={inputClass}>
                <option value="">Select</option>
                <option value="10">Class 10</option>
                <option value="12">Class 12</option>
              </select>
            </div>
            <div>
              <label htmlFor="register-board" className="mb-1 block text-sm font-medium text-gray-700">
                Board
              </label>
              <select id="register-board" value={form.board} onChange={update("board")} className={inputClass}>
                <option value="Bihar Board">Bihar Board</option>
                <option value="CBSE">CBSE</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          {form.studentClass === "12" && (
            <div>
              <label htmlFor="register-stream" className="mb-1 block text-sm font-medium text-gray-700">
                Stream (Class 12)
              </label>
              <select
                id="register-stream"
                value={form.stream}
                onChange={update("stream")}
                className={inputClass}
              >
                <option value="">Select stream</option>
                <option value="science">Science (विज्ञान)</option>
                <option value="commerce">Commerce (वाणिज्य)</option>
                <option value="arts">Arts / Humanities (कला)</option>
              </select>
            </div>
          )}

          <div>
            <label htmlFor="register-phone" className="mb-1 block text-sm font-medium text-gray-700">
              Mobile number (optional)
            </label>
            <input id="register-phone" type="tel" autoComplete="tel" value={form.phone} onChange={update("phone")} placeholder="10-digit mobile number" className={inputClass} />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
          >
            {submitting ? "Creating account..." : "Sign Up"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-gray-600">
          Pehle se account hai?{" "}
          <Link to="/login" state={{ from }} className="font-semibold text-blue-600 hover:underline">
            Login karo
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
