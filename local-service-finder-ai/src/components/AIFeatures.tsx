
import {
  BrainCircuit,
  Camera,
  MessageSquareWarning,
  Languages,
  ShieldCheck,
  Star,
  IndianRupee,
  Clock,
} from "lucide-react";

const features = [
  {
    title: "Smart Service Classification",
    description:
      "Understand customer requirements and identify suitable service categories using NLP.",
    icon: BrainCircuit,
  },
  {
    title: "AI Image Problem Diagnosis",
    description:
      "Upload an image of a damaged item to identify possible problems and suggest service categories.",
    icon: Camera,
  },
  {
    title: "AI Complaint Classification",
    description:
      "Classify customer complaints into suitable categories to support admin review.",
    icon: MessageSquareWarning,
  },
  {
    title: "Multilingual Voice Search",
    description:
      "Search for local services using supported regional languages.",
    icon: Languages,
  },
  {
    title: "AI Trust Score",
    description:
      "Evaluate provider information using relevant service quality factors.",
    icon: ShieldCheck,
  },
  {
    title: "Review Analysis",
    description:
      "Analyse customer feedback and identify suspicious review patterns.",
    icon: Star,
  },
  {
    title: "Price Estimation",
    description:
      "Provide estimated service prices based on available service information.",
    icon: IndianRupee,
  },
  {
    title: "Availability Prediction",
    description:
      "Assist customers in finding suitable service time slots.",
    icon: Clock,
  },
];

function AIFeatures() {
  return (
    <section id="ai-features" className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">

        <div className="mb-14 text-center">
          <p className="font-semibold text-primary">INTELLIGENT TECHNOLOGY</p>

          <h2 className="heading-font mt-3 text-3xl font-extrabold text-dark md:text-4xl">
            AI-Powered Features
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Explore intelligent features designed to make local
            service discovery easier and more convenient.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-gray-100 bg-light p-6 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="inline-flex rounded-xl bg-accent p-4 text-primary">
                  <Icon size={27} />
                </div>

                <h3 className="mt-5 text-lg font-bold text-dark">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default AIFeatures;
