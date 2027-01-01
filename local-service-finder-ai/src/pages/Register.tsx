
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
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
  const navigate = useNavigate();

  const [role, setRole] = useState<"customer" | "provider">("customer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");

    // Name validation
    if (name.trim().length < 3) {
      setMessage("Please enter your full name (at least 3 characters).");
      return;
    }

    // Email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setMessage("Please enter a valid email address.");
      return;
    }

    // Phone validation
    if (!/^[0-9]{10}$/.test(phone.trim())) {
      setMessage("Please enter a valid 10-digit phone number.");
      return;
    }

    // Location validation
    if (!location.trim()) {
      setMessage("Please enter your location.");
      return;
    }

    // Password validation
    if (password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    if (!/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
      setMessage("Password must contain at least one uppercase letter and one number.");
      return;
    }

    // Confirm password validation
    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    // Demo registration only.
    // Replace with backend API registration later.
    const demoUser = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      location: location.trim(),
      role,
    };

    localStorage.setItem("user", JSON.stringify(demoUser));

    setMessage("Registration details validated successfully!");

    // Navigate to the selected account's login page
    navigate("/login", {
      state: {
        email: email.trim(),
        role,
        registered: true,
      },
    });
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-light px-4 py-10">
      <div className="w-full max-w-lg rounded-3xl border border-gray-100 bg-white p-6 shadow-xl sm:p-9">

        {/* Logo */}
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

        {/* Heading */}
        <div className="mb-7 text-center">
          <h1 className="heading-font text-3xl font-extrabold text-dark">
            Create Your Account
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Join NearNest AI and get started.
          </p>
        </div>

        {/* Role Selection */}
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

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Full Name */}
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
                onChange={(event) => {
                  setName(event.target.value);
                  setMessage("");
                }}
                placeholder="Enter your full name"
                autoComplete="name"
                required
                minLength={3}
                className="min-w-0 flex-1 bg-transparent py-3 text-sm text-dark outline-none placeholder:text-gray-400"
              />
            </div>
          </div>

          {/* Email */}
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

          {/* Phone */}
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
                onChange={(event) => {
                  setPhone(event.target.value);
                  setMessage("");
                }}
                placeholder="10-digit phone number"
                pattern="[0-9]{10}"
                maxLength={10}
                inputMode="numeric"
                autoComplete="tel"
                required
                className="min-w-0 flex-1 bg-transparent py-3 text-sm text-dark outline-none placeholder:text-gray-400"
              />
            </div>
          </div>

          {/* Location */}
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
                onChange={(event) => {
                  setLocation(event.target.value);
                  setMessage("");
                }}
                placeholder="Enter your location"
                autoComplete="street-address"
                required
                className="min-w-0 flex-1 bg-transparent py-3 text-sm text-dark outline-none placeholder:text-gray-400"
              />
            </div>
          </div>

          {/* Password */}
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
                onChange={(event) => {
                  setPassword(event.target.value);
                  setMessage("");
                }}
                placeholder="Minimum 8 characters"
                autoComplete="new-password"
                minLength={8}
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

          {/* Confirm Password */}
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
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(event) => {
                  setConfirmPassword(event.target.value);
                  setMessage("");
                }}
                placeholder="Re-enter your password"
                autoComplete="new-password"
                required
                className="min-w-0 flex-1 bg-transparent py-3 text-sm text-dark outline-none placeholder:text-gray-400"
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
                className="shrink-0 text-gray-400 hover:text-primary"
              >
                {showConfirmPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>
          </div>

          {/* Message */}
          {message && (
            <p
              role="alert"
              className="rounded-xl bg-red-50 p-3 text-center text-sm leading-6 text-red-600"
            >
              {message}
            </p>
          )}

          {/* Register Button */}
          <button
            type="submit"
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3.5 font-bold text-white transition hover:bg-dark"
          >
            Create Account <ArrowRight size={18} />
          </button>

        </form>

        {/* Login Link */}
        <p className="mt-6 text-center text-sm text-gray-500">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-bold text-primary hover:underline"
          >
            Login
          </Link>
        </p>

        {/* Home Link */}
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
