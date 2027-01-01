import type React from "react";
import { useState } from "react";
import { UserCircle, Save } from "lucide-react";

function CustomerProfile() {
  const [profile, setProfile] = useState({
    name: "Customer Name",
    email: "customer@example.com",
    phone: "9876543210",
    location: "Kanchipuram, Tamil Nadu",
  });

  const [message, setMessage] = useState("");

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setProfile({
      ...profile,
      [event.target.name]: event.target.value,
    });
    setMessage("");
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("Profile updated in this demo.");
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold text-dark">My Profile</h2>
        <p className="mt-1 text-sm text-gray-500">
          View and manage your personal information.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8"
      >
        <div className="mb-7 flex items-center gap-4">
          <UserCircle size={64} className="text-primary" />
          <div>
            <h3 className="font-bold text-dark">{profile.name}</h3>
            <p className="text-sm text-gray-500">Customer Account</p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {[
            { label: "Full Name", name: "name" },
            { label: "Email Address", name: "email" },
            { label: "Phone Number", name: "phone" },
            { label: "Location", name: "location" },
          ].map((field) => (
            <div key={field.name}>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                {field.label}
              </label>
              <input
                name={field.name}
                value={profile[field.name as keyof typeof profile]}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-primary"
              />
            </div>
          ))}
        </div>

        {message && (
          <p className="mt-4 text-sm font-semibold text-primary">
            {message}
          </p>
        )}

        <button
          type="submit"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white hover:opacity-90"
        >
          <Save size={18} />
          Save Changes
        </button>
      </form>
    </div>
  );
}

export default CustomerProfile;
