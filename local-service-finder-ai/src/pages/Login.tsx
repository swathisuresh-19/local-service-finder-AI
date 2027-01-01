import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Sparkles,
  Mail,
  Lock,
  ArrowRight,
  Eye,
  EyeOff,
} from "lucide-react";

function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState<"customer" | "provider">("customer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");

    if (!email.trim() || !password.trim()) {
      setMessage("Please enter your email and password.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setMessage("Please enter a valid email address.");
      return;
    }

    // Demo navigation only.
    // Replace this section with backend authentication later.
    const demoUser = {
      email: email.trim(),
      role,
    };

    localStorage.setItem("user", JSON.stringify(demoUser));

    if (role === "customer") {
      navigate("/customer/dashboard");
    } else {
      navigate("/provider/dashboard");
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-light px-4 py-10">
      <div className="w-full max-w-md rounded-3xl border border-gray-100 bg-white p-6 shadow-xl sm:p-9">

        <Link to="/" className="mb-8 flex items-center justify-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-white">
            <Sparkles size={23} />
          </div>

          <span className="heading-font text-2xl font-extrabold text-dark">
            NearNest <span className="text-primary">AI</span>
          </span>
        </Link>

        <div className="mb-7 text-center">
          <h1 className="heading-font text-3xl font-extrabold text-dark">
            Welcome Back!
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Login to continue to your account.
          </p>
        </div>

        {/* Account Role */}
        <div className="mb-6 grid grid-cols-2 gap-2 rounded-xl bg-gray-100 p-1">
          <button
            type="button"
            onClick={() => {
              setRole("customer");
              setMessage("");
            }}
            className={`rounded-lg px-3 py-3 text-sm font-semibold transition ${
              role === "customer"
                ? "bg-primary text-white shadow-sm"
                : "text-gray-600 hover:bg-white"
            }`}
          >
            Customer
          </button>

          <button
            type="button"
            onClick={() => {
              setRole("provider");
              setMessage("");
            }}
            className={`rounded-lg px-3 py-3 text-sm font-semibold transition ${
              role === "provider"
                ? "bg-primary text-white shadow-sm"
                : "text-gray-600 hover:bg-white"
            }`}
          >
            Service Provider
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email */}
          <div>
            <label
              htmlFor="login-email"
              className="mb-2 block text-sm font-semibold text-dark"
            >
              Email Address
            </label>

            <div className="flex min-h-12 w-full items-center gap-3 rounded-xl border border-gray-200 px-4 transition focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10">
              <Mail size={18} className="shrink-0 text-gray-400" />

              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setMessage("");
                }}
                placeholder="Enter your email"
                autoComplete="email"
                required
                className="min-w-0 flex-1 bg-transparent py-3 text-sm text-dark outline-none placeholder:text-gray-400"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="login-password"
              className="mb-2 block text-sm font-semibold text-dark"
            >
              Password
            </label>

            <div className="flex min-h-12 w-full items-center gap-3 rounded-xl border border-gray-200 px-4 transition focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10">
              <Lock size={18} className="shrink-0 text-gray-400" />

              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setMessage("");
                }}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
                className="min-w-0 flex-1 bg-transparent py-3 text-sm text-dark outline-none placeholder:text-gray-400"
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

          {/* Forgot Password */}
          <div className="flex justify-end">
            <Link
              to="/forgot-password"
              className="text-sm font-semibold text-primary hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Error Message */}
          {message && (
            <p
              role="alert"
              className="rounded-xl bg-red-50 p-3 text-center text-sm text-red-600"
            >
              {message}
            </p>
          )}

          {/* Login Button */}
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3.5 font-bold text-white transition hover:bg-dark"
          >
            Login <ArrowRight size={18} />
          </button>
        </form>

        {/* Register Link */}
        <p className="mt-7 text-center text-sm text-gray-500">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="font-bold text-primary hover:underline"
          >
            Register Now
          </Link>
        </p>

        {/* Admin Login */}
        <div className="mt-5 border-t border-gray-100 pt-5 text-center">
          <Link
            to="/admin/login"
            className="text-sm font-semibold text-gray-500 hover:text-primary"
          >
            Admin Login
          </Link>
        </div>

        {/* Home */}
        <div className="mt-4 text-center">
          <Link
            to="/"
            className="text-xs text-gray-400 hover:text-primary"
          >
            ← Back to Home
          </Link>
        </div>

      </div>
    </main>
  );
}

export default Login;
