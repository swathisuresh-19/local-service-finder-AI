
import { useState } from "react";
import { Save, UserRound } from "lucide-react";

function ProviderProfile() {
  const [profile, setProfile] = useState({
    name: "Arun Kumar",
    email: "arun@example.com",
    phone: "9876543210",
    location: "Kanchipuram, Tamil Nadu",
    experience: "5",
    profession: "Electrician",
    description: "Experienced professional providing reliable electrical services.",
  });

  const [saved, setSaved] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
    setSaved(false);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaved(true);
  };

  const fields = [
    { label: "Full Name", name: "name", type: "text" },
    { label: "Email Address", name: "email", type: "email" },
    { label: "Phone Number", name: "phone", type: "tel" },
    { label: "Location", name: "location", type: "text" },
    { label: "Profession", name: "profession", type: "text" },
    { label: "Experience (Years)", name: "experience", type: "number" },
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-dark">My Profile</h1>
        <p className="mt-2 text-gray-500">Manage your professional information.</p>
      </div>

      <form onSubmit={handleSubmit} className="rounded-2xl border bg-white p-6 shadow-sm">
        <div className="mb-6 flex items-center gap-4">
          <div className="rounded-full bg-green-100 p-4 text-primary">
            <UserRound size={32} />
          </div>
          <div>
            <h2 className="font-bold text-dark">{profile.name}</h2>
            <p className="text-sm text-gray-500">Service Provider</p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {fields.map(field => (
            <label key={field.name} className="block">
              <span className="mb-2 block text-sm font-medium text-gray-700">
                {field.label}
              </span>
              <input
                name={field.name}
                type={field.type}
                value={profile[field.name as keyof typeof profile]}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-primary"
              />
            </label>
          ))}
        </div>

        <label className="mt-5 block">
          <span className="mb-2 block text-sm font-medium text-gray-700">
            Professional Description
          </span>
          <textarea
            name="description"
            rows={4}
            value={profile.description}
            onChange={handleChange}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-primary"
          />
        </label>

        {saved && (
          <p className="mt-4 text-sm font-medium text-green-700">
            Profile changes saved in this demo session.
          </p>
        )}

        <button className="mt-6 flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-white hover:opacity-90">
          <Save size={18} /> Save Changes
        </button>
      </form>
    </div>
  );
}

export default ProviderProfile;
