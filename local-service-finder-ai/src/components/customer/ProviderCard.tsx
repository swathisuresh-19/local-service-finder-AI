
import { Link } from "react-router-dom";
import { MapPin, Star, ShieldCheck } from "lucide-react";

export interface Provider {
  id: string;
  name: string;
  profession: string;
  experience: string;
  rating: number;
  distance: string;
  price: string;
  image: string;
  trustScore: number;
}

interface ProviderCardProps {
  provider: Provider;
}

function ProviderCard({ provider }: ProviderCardProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center gap-4 p-5">
        <img
          src={provider.image}
          alt={provider.name}
          className="h-16 w-16 rounded-2xl object-cover"
        />

        <div className="min-w-0 flex-1">
          <h3 className="truncate font-bold text-dark">
            {provider.name}
          </h3>
          <p className="text-sm text-gray-500">{provider.profession}</p>

          <div className="mt-1 flex items-center gap-1 text-sm">
            <Star size={15} className="fill-yellow-400 text-yellow-400" />
            <span className="font-semibold text-dark">
              {provider.rating}
            </span>
            <span className="text-gray-400">Rating</span>
          </div>
        </div>
      </div>

      <div className="space-y-3 border-t border-gray-100 px-5 py-4 text-sm text-gray-500">
        <div className="flex items-center justify-between">
          <span>Experience</span>
          <span className="font-semibold text-dark">
            {provider.experience}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1">
            <MapPin size={15} />
            Distance
          </span>
          <span className="font-semibold text-dark">
            {provider.distance}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1">
            <ShieldCheck size={15} className="text-primary" />
            AI Trust Score
          </span>
          <span className="font-bold text-primary">
            {provider.trustScore}/100
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span>Starting Price</span>
          <span className="font-bold text-dark">{provider.price}</span>
        </div>
      </div>

      <div className="px-5 pb-5">
        <Link
          to={`/customer/providers/${provider.id}`}
          className="block rounded-xl bg-primary px-4 py-3 text-center text-sm font-semibold text-white transition hover:opacity-90"
        >
          View Profile
        </Link>
      </div>
    </div>
  );
}

export default ProviderCard;
