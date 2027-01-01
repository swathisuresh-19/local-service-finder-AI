
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
  Mail,
  ArrowLeft,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setMessage("");
    setError("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    // Frontend demo only.
    // Connect the password reset API here later.
    setSubmitted(true);
    setMessage(
      "Your email has been validated. Password reset email functionality will be available after backend integration."
    );
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-light px-4 py-10">
      <div className="w-full max-w-md rounded-3xl border border-gray-100 bg-white p-6 shadow-xl sm:p-9">

        {/* Logo */}
        <Link
          to="/"
          className="mb-9 flex items-center justify-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-white">
            <Sparkles size={23} />
          </div>

          <span className="heading-font text-2xl font-extrabold text-dark">
            NearNest <span className="text-primary">AI</span>
          </span>
        </Link>

        {/* Icon */}
        <div className="mb-5 flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent text-primary">
            <Mail size={30} />
          </div>
        </div>

        {/* Heading */}
        <div className="mb-7 text-center">
          <h1 className="heading-font text-3xl font-extrabold text-dark">
            Forgot Password?
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            No worries! Enter your registered email address.
            We will help you reset your password.
          </p>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div>
              <label
                htmlFor="forgot-email"
                className="mb-2 block text-sm font-semibold text-dark"
              >
                Email Address
              </label>

              <div className="flex min-h-12 w-full items-center gap-3 rounded-xl border border-gray-200 px-4 transition focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10">
                <Mail size={18} className="shrink-0 text-gray-400" />

                <input
                  id="forgot-email"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setError("");
                  }}
                  placeholder="Enter your registered email"
                  autoComplete="email"
                  required
                  className="min-w-0 flex-1 bg-transparent py-3 text-sm text-dark outline-none placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* Error */}
            {error && (
              <p
                role="alert"
                className="rounded-xl bg-red-50 p-3 text-center text-sm text-red-600"
              >
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3.5 font-bold text-white transition hover:bg-dark"
            >
              Send Reset Link <ArrowRight size={18} />
            </button>

          </form>
        ) : (
          /* Success Message */
          <div className="rounded-2xl border border-green-100 bg-green-50 p-5 text-center">

            <div className="mb-3 flex justify-center text-green-600">
              <CheckCircle size={38} />
            </div>

            <h2 className="font-bold text-dark">
              Email Validated!
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-600">
              {message}
            </p>

            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setMessage("");
              }}
              className="mt-4 text-sm font-semibold text-primary hover:underline"
            >
              Try Another Email
            </button>
          </div>
        )}

        {/* Back to Login */}
        <div className="mt-7 text-center">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            <ArrowLeft size={17} />
            Back to Login
          </Link>
        </div>

        {/* Home */}
        <div className="mt-5 border-t border-gray-100 pt-5 text-center">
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

export default ForgotPassword;
