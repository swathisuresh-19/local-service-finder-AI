
import { useNavigate, useParams } from "react-router-dom";
import { Star, MapPin, ShieldCheck, CalendarDays } from "lucide-react";

const providerData = {
  "provider-1": {
    name: "Arun Kumar",
    profession: "AC Technician",
    experience: "5 Years",
    rating: 4.8,
    distance: "2.5 km",
    price: "₹499",
    trustScore: 94,
    image: "https://i.pravatar.cc/300?img=12",
    description:
      "Experienced AC technician providing AC installation, servicing and repair services.",
  },
  "provider-2": {
    name: "Ramesh Kumar",
    profession: "Professional Plumber",
    experience: "7 Years",
    rating: 4.7,
    distance: "3 km",
    price: "₹299",
    trustScore: 91,
    image: "https://i.pravatar.cc/300?img=13",
    description:
      "Professional plumber providing pipe repairs, tap installation and water leakage services.",
  },
  "provider-3": {
    name: "Karthik",
    profession: "Electrician",
    experience: "4 Years",
    rating: 4.6,
    distance: "4 km",
    price: "₹350",
    trustScore: 89,
    image: "https://i.pravatar.cc/300?img=14",
    description:
      "Electrician offering home electrical repairs and installation services.",
  },
};

function ProviderProfile() {
  const { id } = useParams();
  const navigate = useNavigate();

  const provider =
    providerData[id as keyof typeof providerData] || providerData["provider-1"];

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <button
        onClick={() => navigate(-1)}
        className="text-sm font-semibold text-primary"
      >
        ← Back
      </button>

      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="h-32 bg-gradient-to-r from-primary to-[#236D59]" />

        <div className="px-6 pb-7">
          <div className="-mt-12 flex flex-wrap items-end justify-between gap-4">
            <img
              src={provider.image}
              alt={provider.name}
              className="h-24 w-24 rounded-2xl border-4 border-white object-cover"
            />

            <span className="rounded-full bg-green-50 px-4 py-2 text-sm font-bold text-green-700">
              Sample Profile
            </span>
          </div>

          <h2 className="mt-4 text-2xl font-extrabold text-dark">
            {provider.name}
          </h2>
          <p className="mt-1 text-gray-500">{provider.profession}</p>

          <p className="mt-5 text-sm leading-7 text-gray-600">
            {provider.description}
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-gray-50 p-4">
              <p className="text-sm text-gray-500">Experience</p>
              <p className="mt-1 font-bold text-dark">
                {provider.experience}
              </p>
            </div>

            <div className="rounded-xl bg-gray-50 p-4">
              <p className="text-sm text-gray-500">Starting Price</p>
              <p className="mt-1 font-bold text-dark">{provider.price}</p>
            </div>

            <div className="rounded-xl bg-gray-50 p-4">
              <p className="text-sm text-gray-500">Customer Rating</p>
              <p className="mt-1 flex items-center gap-2 font-bold text-dark">
                <Star size={17} className="fill-yellow-400 text-yellow-400" />
                {provider.rating}/5
              </p>
            </div>

            <div className="rounded-xl bg-gray-50 p-4">
              <p className="text-sm text-gray-500">Distance</p>
              <p className="mt-1 flex items-center gap-2 font-bold text-dark">
                <MapPin size={17} />
                {provider.distance}
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-green-100 bg-green-50 p-5">
            <div className="flex items-center gap-2 text-primary">
              <ShieldCheck size={22} />
              <h3 className="font-bold">AI Trust Score</h3>
            </div>
            <p className="mt-3 text-3xl font-extrabold text-primary">
              {provider.trustScore}/100
            </p>
            <p className="mt-1 text-sm text-gray-600">
              Demonstration score only. Actual AI-based scoring will be
              integrated later.
            </p>
          </div>

          <button
            onClick={() => navigate("/customer/bookings")}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-bold text-white hover:opacity-90"
          >
            <CalendarDays size={19} />
            Continue to Bookings
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProviderProfile;
