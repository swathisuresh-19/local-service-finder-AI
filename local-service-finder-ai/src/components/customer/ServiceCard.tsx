import type React from "react";
import { Link } from "react-router-dom";
import {
  Zap,
  Droplets,
  Hammer,
  Wind,
  Sparkles,
  Smartphone,
  Laptop,
  Car,
  ArrowRight,
} from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: string;
  category: string;
}

const iconMap: Record<string, React.ElementType> = {
  electrician: Zap,
  plumber: Droplets,
  carpenter: Hammer,
  ac: Wind,
  cleaning: Sparkles,
  mobile: Smartphone,
  laptop: Laptop,
  vehicle: Car,
};

function ServiceCard({
  title,
  description,
  icon,
  category,
}: ServiceCardProps) {
  const Icon = iconMap[icon] || Sparkles;

  return (
    <Link
      to={`/services/${category}`}
      className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-primary transition group-hover:bg-primary group-hover:text-white">
        <Icon size={24} />
      </div>

      <h3 className="mb-2 font-bold text-dark">{title}</h3>

      <p className="mb-4 text-sm leading-6 text-gray-500">
        {description}
      </p>

      <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
        Explore Services
        <ArrowRight size={16} />
      </span>
    </Link>
  );
}

export default ServiceCard;
