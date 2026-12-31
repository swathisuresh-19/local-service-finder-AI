
import { Search, UserCheck, CalendarCheck } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Search Your Service",
    description:
      "Search for the service you need using text, voice or image upload.",
    icon: Search,
  },
  {
    number: "02",
    title: "Choose a Professional",
    description:
      "Explore nearby professionals based on ratings, experience and trust information.",
    icon: UserCheck,
  },
  {
    number: "03",
    title: "Book Your Service",
    description:
      "Choose a suitable date and time and proceed with your service booking.",
    icon: CalendarCheck,
  },
];

function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-light px-6 py-20">
      <div className="mx-auto max-w-7xl">

        <div className="mb-14 text-center">
          <p className="font-semibold text-primary">SIMPLE PROCESS</p>

          <h2 className="heading-font mt-3 text-3xl font-extrabold text-dark md:text-4xl">
            How It Works
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Find and book trusted local service professionals
            through a simple three-step process.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="rounded-2xl bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-accent text-primary">
                  <Icon size={30} />
                </div>

                <p className="mt-5 font-bold text-primary">
                  STEP {step.number}
                </p>

                <h3 className="mt-3 text-xl font-bold text-dark">
                  {step.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default HowItWorks;
