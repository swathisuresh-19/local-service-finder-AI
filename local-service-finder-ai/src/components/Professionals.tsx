
import { Link } from "react-router-dom";
import { Star, MapPin, Briefcase } from "lucide-react";

const professionals = [
  {
    id: "provider-1",
    name: "Kumar Raj",
    service: "Electrician",
    experience: "5 Years Experience",
    rating: "4.8",
    location: "Nearby Location",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500",
  },
  {
    id: "provider-2",
    name: "Arun Kumar",
    service: "Plumbing Specialist",
    experience: "4 Years Experience",
    rating: "4.7",
    location: "Nearby Location",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500",
  },
  {
    id: "provider-3",
    name: "Suresh M",
    service: "Home Service Professional",
    experience: "6 Years Experience",
    rating: "4.9",
    location: "Nearby Location",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500",
  },
];

function Professionals() {
  return (
    <section id="professionals" className="bg-light px-6 py-20">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12 text-center">
          <p className="font-semibold text-primary">OUR PROFESSIONALS</p>

          <h2 className="heading-font mt-3 text-3xl font-extrabold text-dark md:text-4xl">
            Meet Our Service Professionals
          </h2>

          <p className="mt-4 text-gray-600">
            Explore sample professional profiles.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {professionals.map((person) => (
            <div
              key={person.id}
              className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <img
                src={person.image}
                alt={person.name}
                className="h-56 w-full object-cover"
              />

              <div className="p-6">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-bold text-dark">
                    {person.name}
                  </h3>

                  <span className="flex items-center gap-1 rounded-lg bg-amber-50 px-3 py-1 text-sm font-semibold text-amber-700">
                    <Star size={15} fill="currentColor" />
                    {person.rating}
                  </span>
                </div>

                <p className="mt-2 font-medium text-primary">
                  {person.service}
                </p>

                <div className="mt-4 space-y-3 text-sm text-gray-600">
                  <p className="flex items-center gap-2">
                    <Briefcase size={17} />
                    {person.experience}
                  </p>

                  <p className="flex items-center gap-2">
                    <MapPin size={17} />
                    {person.location}
                  </p>
                </div>

                <Link
                  to={`/providers/${person.id}`}
                  className="mt-6 block rounded-xl bg-primary px-5 py-3 text-center font-semibold text-white transition hover:opacity-90"
                >
                  View Profile
                </Link>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-gray-500">
          Illustrative demo profiles and ratings. Actual provider information
          will be displayed after backend integration.
        </p>

      </div>
    </section>
  );
}

export default Professionals;
