
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-light px-6 text-center">
      <h1 className="text-7xl font-extrabold text-primary">404</h1>

      <h2 className="mt-5 text-2xl font-bold text-dark">
        Page Not Found
      </h2>

      <p className="mt-3 text-gray-600">
        The page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="mt-7 rounded-xl bg-primary px-7 py-3 font-semibold text-white"
      >
        Back to Home
      </Link>
    </div>
  );
}

export default NotFound;
