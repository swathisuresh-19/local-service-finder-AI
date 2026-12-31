
import { Link, useParams } from "react-router-dom";

function ProviderProfile() {
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-light px-6 py-12">
      <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-sm">
        <Link to="/services" className="font-semibold text-primary">
          ← Back to Services
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-5">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-accent text-3xl font-bold text-primary">
            P
          </div>

          <div>
            <h1 className="text-2xl font-extrabold text-dark">
              Service Professional
            </h1>
            <p className="mt-1 text-gray-600">Provider ID: {id}</p>
            <p className="mt-1">⭐ 4.8 Rating</p>
          </div>
        </div>

        <div className="mt-8 space-y-4">
          <div className="rounded-xl bg-light p-4">
            <h2 className="font-bold text-dark">Professional Details</h2>
            <p className="mt-2 text-sm text-gray-600">
              Service experience, skills and qualifications will be displayed here.
            </p>
          </div>

          <div className="rounded-xl bg-light p-4">
            <h2 className="font-bold text-dark">AI Trust Score</h2>
            <p className="mt-2 text-sm text-gray-600">
              Trust score will be displayed after connecting the AI model and provider data.
            </p>
          </div>

          <div className="rounded-xl bg-light p-4">
            <h2 className="font-bold text-dark">Customer Reviews</h2>
            <p className="mt-2 text-sm text-gray-600">
              Customer ratings and feedback will appear here.
            </p>
          </div>
        </div>

        <Link
          to="/login"
          className="mt-8 block rounded-xl bg-primary px-6 py-3 text-center font-semibold text-white"
        >
          Login to Continue Booking
        </Link>
      </div>
    </div>
  );
}

export default ProviderProfile;
