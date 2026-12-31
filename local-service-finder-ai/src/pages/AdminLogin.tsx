
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Mail,
  Lock,
  ArrowLeft,
  Eye,
  EyeOff,
} from "lucide-react";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim() || !password.trim()) {
      setMessage("Please enter admin email and password.");
      return;
    }

    setMessage(
      "Form validated. Secure admin authentication is not connected yet."
    );
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-light px-4 py-10">
      <div className="w-full max-w-md rounded-3xl border border-gray-100 bg-white p-6 shadow-xl sm:p-9">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent text-primary">
          <ShieldCheck size={32} />
        </div>

        <div className="mb-8 text-center">
          <h1 className="heading-font text-3xl font-extrabold text-dark">
            Admin Login
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Access the administration portal.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="admin-email"
              className="mb-2 block text-sm font-semibold text-dark"
            >
              Admin Email
            </label>

            <div className="flex min-h-12 w-full items-center gap-3 rounded-xl border border-gray-200 px-4 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10">
              <Mail size={18} className="shrink-0 text-gray-400" />

              <input
                id="admin-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter admin email"
                autoComplete="username"
                required
                className="min-w-0 flex-1 bg-transparent py-3 text-sm outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-2 block text-sm font-semibold text-dark"
            >
              Password
            </label>

            <div className="flex min-h-12 w-full items-center gap-3 rounded-xl border border-gray-200 px-4 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10">
              <Lock size={18} className="shrink-0 text-gray-400" />

              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter admin password"
                autoComplete="current-password"
                required
                className="min-w-0 flex-1 bg-transparent py-3 text-sm outline-none"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="shrink-0 text-gray-400 hover:text-primary"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-primary px-4 py-3.5 font-bold text-white transition hover:bg-dark"
          >
            Login as Admin
          </button>

          {message && (
            <p
              role="status"
              className="rounded-xl bg-accent p-3 text-center text-sm leading-6 text-dark"
            >
              {message}
            </p>
          )}
        </form>

        <div className="mt-7 border-t border-gray-100 pt-5 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-primary"
          >
            <ArrowLeft size={16} /> Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}

export default AdminLogin;
