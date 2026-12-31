
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
  User,
  Mail,
  Lock,
  Phone,
  MapPin,
  ArrowRight,
  Eye,
  EyeOff,
} from "lucide-react";

function Register() {
  const [role, setRole] = useState<"customer" | "provider">("customer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setMessage(
      "Registration form validated. Backend registration is not connected yet."
    );
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-light px-4 py-10">
      <div className="w-full max-w-lg rounded-3xl border border-gray-100 bg-white p-6 shadow-xl sm:p-9">
        <Link
          to="/"
          className="mb-7 flex items-center justify-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-white">
            <Sparkles size={23} />
          </div>

          <span className="heading-font text-2xl font-extrabold text-dark">
            NearNest <span className="text-primary">AI</span>
          </span>
        </Link>

        <div className="mb-7 text-center">
          <h1 className="heading-font text-3xl font-extrabold text-dark">
            Create Your Account
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Join NearNest AI and get started.
          </p>
        </div>

        <div className="mb-6 grid grid-cols-2 gap-2 rounded-xl bg-gray-100 p-1">
          <button
            type="button"
            onClick={() => setRole("customer")}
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
            onClick={() => setRole("provider")}
            className={`rounded-lg px-3 py-3 text-sm font-semibold transition ${
              role === "provider"
                ? "bg-primary text-white shadow-sm"
                : "text-gray-600 hover:bg-white"
            }`}
          >
            Service Provider
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="register-name"
              className="mb-2 block text-sm font-semibold text-dark"
            >
              Full Name
            </label>

            <div className="flex min-h-12 w-full items-center gap-3 rounded-xl border border-gray-200 px-4 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10">
              <User size={18} className="shrink-0 text-gray-400" />
              <input
                id="register-name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Enter your full name"
                autoComplete="name"
                required
                className="min-w-0 flex-1 bg-transparent py-3 text-sm outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="register-email"
              className="mb-2 block text-sm font-semibold text-dark"
            >
              Email Address
            </label>

            <div className="flex min-h-12 w-full items-center gap-3 rounded-xl border border-gray-200 px-4 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10">
              <Mail size={18} className="shrink-0 text-gray-400" />
              <input
                id="register-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your email"
                autoComplete="email"
                required
                className="min-w-0 flex-1 bg-transparent py-3 text-sm outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="register-phone"
              className="mb-2 block text-sm font-semibold text-dark"
            >
              Phone Number
            </label>

            <div className="flex min-h-12 w-full items-center gap-3 rounded-xl border border-gray-200 px-4 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10">
              <Phone size={18} className="shrink-0 text-gray-400" />
              <input
                id="register-phone"
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="10-digit phone number"
                pattern="[0-9]{10}"
                title="Enter a 10-digit phone number"
                autoComplete="tel"
                required
                className="min-w-0 flex-1 bg-transparent py-3 text-sm outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="register-location"
              className="mb-2 block text-sm font-semibold text-dark"
            >
              Location
            </label>

            <div className="flex min-h-12 w-full items-center gap-3 rounded-xl border border-gray-200 px-4 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10">
              <MapPin size={18} className="shrink-0 text-gray-400" />
              <input
                id="register-location"
                type="text"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                placeholder="Enter your location"
                autoComplete="street-address"
                required
                className="min-w-0 flex-1 bg-transparent py-3 text-sm outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="register-password"
              className="mb-2 block text-sm font-semibold text-dark"
            >
              Password
            </label>

            <div className="flex min-h-12 w-full items-center gap-3 rounded-xl border border-gray-200 px-4 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10">
              <Lock size={18} className="shrink-0 text-gray-400" />
              <input
                id="register-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Minimum 8 characters"
                autoComplete="new-password"
                minLength={8}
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

          <div>
            <label
              htmlFor="confirm-password"
              className="mb-2 block text-sm font-semibold text-dark"
            >
              Confirm Password
            </label>

            <div className="flex min-h-12 w-full items-center gap-3 rounded-xl border border-gray-200 px-4 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10">
              <Lock size={18} className="shrink-0 text-gray-400" />
              <input
                id="confirm-password"
                type="password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                placeholder="Re-enter your password"
                autoComplete="new-password"
                required
                className="min-w-0 flex-1 bg-transparent py-3 text-sm outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3.5 font-bold text-white transition hover:bg-dark"
          >
            Create Account <ArrowRight size={18} />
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

        <p className="mt-6 text-center text-sm text-gray-500">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-bold text-primary hover:underline"
          >
            Login
          </Link>
        </p>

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

export default Register;
