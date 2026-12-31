
import { Link } from "react-router-dom";
import {
  Zap,
  Droplets,
  Hammer,
  Wind,
  SprayCan,
  Smartphone,
  Laptop,
  Car,
} from "lucide-react";

const services = [
  { name: "Electrician", icon: Zap, description: "Electrical repairs and installation" },
  { name: "Plumber", icon: Droplets, description: "Pipe leaks and plumbing services" },
  { name: "Carpenter", icon: Hammer, description: "Furniture repair and woodwork" },
  { name: "AC Repair", icon: Wind, description: "AC service and maintenance" },
  { name: "Home Cleaning", icon: SprayCan, description: "Professional home cleaning" },
  { name: "Mobile Repair", icon: Smartphone, description: "Mobile repair and support" },
  { name: "Laptop Repair", icon: Laptop, description: "Laptop service and repair" },
  { name: "Vehicle Repair", icon: Car, description: "Car and bike repair services" },
];

function Services() {
  return (
    <section id="services" className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="font-semibold text-primary">OUR SERVICES</p>
          <h2 className="heading-font mt-3 text-3xl font-extrabold text-dark md:text-4xl">
            What Service Do You Need?
          </h2>
          <p className="mt-4 text-gray-600">
            Choose a service to discover available professionals.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <Link
                key={service.name}
                to={`/services/${encodeURIComponent(service.name.toLowerCase().replaceAll(" ", "-"))}`}
                className="group rounded-2xl border border-gray-100 bg-light p-6 transition hover:-translate-y-1 hover:border-primary hover:shadow-lg"
              >
                <div className="mb-5 inline-flex rounded-xl bg-accent p-4 text-primary">
                  <Icon size={28} />
                </div>

                <h3 className="text-lg font-bold text-dark">
                  {service.name}
                </h3>

                <p className="mt-2 text-sm text-gray-600">
                  {service.description}
                </p>

                <span className="mt-5 inline-block font-semibold text-primary">
                  Explore Services →
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Services;
