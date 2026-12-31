
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";

function CTA() {
  return (
    <section className="bg-primary px-6 py-20">
      <div className="mx-auto max-w-5xl text-center">

        <div className="mx-auto inline-flex rounded-2xl bg-white/15 p-4 text-white">
          <Sparkles size={35} />
        </div>

        <h2 className="heading-font mt-6 text-3xl font-extrabold text-white md:text-5xl">
          Find the Right Professional Today
        </h2>

        <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/85">
          Discover nearby service professionals and explore
          intelligent service recommendations with Local Service Finder AI.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/register"
            className="flex items-center gap-2 rounded-xl bg-white px-7 py-3 font-bold text-primary transition hover:bg-accent"
          >
            Get Started
            <ArrowRight size={19} />
          </Link>

          <Link
            to="/services"
            className="rounded-xl border border-white px-7 py-3 font-bold text-white transition hover:bg-white/10"
          >
            Explore Services
          </Link>
        </div>

      </div>
    </section>
  );
}

export default CTA;
