
import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-light px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <Link to="/" className="font-semibold text-primary">
          ← Back to Home
        </Link>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div>
            <h1 className="text-4xl font-extrabold text-dark">
              Contact Us
            </h1>
            <p className="mt-4 leading-7 text-gray-600">
              Have a question or need support? Send us a message.
            </p>

            <div className="mt-8 space-y-5">
              <p className="flex items-center gap-3 text-gray-700">
                <Mail className="text-primary" />
                Email: [your email address]
              </p>
              <p className="flex items-center gap-3 text-gray-700">
                <Phone className="text-primary" />
                Phone: [your contact number]
              </p>
              <p className="flex items-center gap-3 text-gray-700">
                <MapPin className="text-primary" />
                Location: [your location]
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-2xl bg-white p-7 shadow-sm"
          >
            <input
              type="text"
              placeholder="Your Name"
              required
              className="w-full rounded-xl border p-3 outline-none focus:border-primary"
            />

            <input
              type="email"
              placeholder="Email Address"
              required
              className="w-full rounded-xl border p-3 outline-none focus:border-primary"
            />

            <input
              type="text"
              placeholder="Subject"
              required
              className="w-full rounded-xl border p-3 outline-none focus:border-primary"
            />

            <textarea
              placeholder="Your Message"
              rows={5}
              required
              className="w-full rounded-xl border p-3 outline-none focus:border-primary"
            />

            <button
              type="submit"
              className="w-full rounded-xl bg-primary p-3 font-semibold text-white hover:opacity-90"
            >
              Send Message
            </button>

            {submitted && (
              <p className="text-sm text-green-700" role="status">
                Form validated successfully. Connect a backend to send your message.
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
