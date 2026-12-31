
import {
  Sparkles,
  Search,
  ShieldCheck,
  Users,
  MapPin,
} from "lucide-react";

function About() {
  return (
    <section id="about" className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-accent px-4 py-2 text-sm font-semibold text-primary">
            About NearNest AI
          </span>

          <h2 className="heading-font mt-5 text-3xl font-extrabold text-dark md:text-4xl">
            Making Local Service Discovery
            <span className="text-primary"> Smarter and Easier</span>
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-600">
            NearNest AI is an AI-powered platform that helps customers
            discover and connect with suitable local service professionals.
            Our goal is to make finding trusted services easier through
            intelligent search, provider recommendations, and convenient
            booking facilities.
          </p>
        </div>

        {/* Content */}
        <div className="mt-14 grid gap-10 md:grid-cols-2 md:items-center">

          {/* Left Content */}
          <div>
            <h3 className="heading-font text-2xl font-bold text-dark">
              Our Purpose
            </h3>

            <p className="mt-4 leading-8 text-gray-600">
              Finding the right local professional can sometimes be
              difficult and time-consuming. NearNest AI aims to simplify
              this process by understanding customer requirements and
              suggesting relevant service providers.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              By combining AI-based service classification, image problem
              diagnosis, complaint classification, and provider
              recommendations, the platform aims to improve the local
              service discovery experience.
            </p>

            <div className="mt-7 flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                <ShieldCheck size={20} />
                Trust-focused discovery
              </div>

              <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                <Sparkles size={20} />
                AI-powered assistance
              </div>
            </div>
          </div>

          {/* Right Feature Cards */}
          <div className="grid gap-5 sm:grid-cols-2">

            <div className="rounded-2xl bg-light p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-primary">
                <Search size={25} />
              </div>

              <h4 className="font-bold text-dark">
                Smart Discovery
              </h4>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                Find suitable services through intelligent search and
                service classification.
              </p>
            </div>

            <div className="rounded-2xl bg-light p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-primary">
                <Users size={25} />
              </div>

              <h4 className="font-bold text-dark">
                Local Professionals
              </h4>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                Discover service professionals based on customer
                requirements and location.
              </p>
            </div>

            <div className="rounded-2xl bg-light p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-primary">
                <ShieldCheck size={25} />
              </div>

              <h4 className="font-bold text-dark">
                Trust & Reviews
              </h4>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                Support better decisions through provider trust scores
                and review analysis.
              </p>
            </div>

            <div className="rounded-2xl bg-light p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-primary">
                <MapPin size={25} />
              </div>

              <h4 className="font-bold text-dark">
                Nearby Services
              </h4>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                Help customers discover relevant service providers
                in their nearby areas.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
