
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Mic, ImagePlus } from "lucide-react";

function Hero() {
  const [searchText, setSearchText] = useState("");
  const [voiceMessage, setVoiceMessage] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    const value = searchText.trim();

    if (!value) {
      setVoiceMessage("Please enter a service name.");
      return;
    }

    navigate(`/services?search=${encodeURIComponent(value)}`);
  };

  const handleVoiceSearch = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setVoiceMessage("Voice search is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.start();

    recognition.onresult = (event: any) => {
      const result = event.results[0][0].transcript;
      setSearchText(result);
      setVoiceMessage("Voice input captured. Click Search to continue.");
    };

    recognition.onerror = () => {
      setVoiceMessage("Unable to capture voice. Please try again.");
    };
  };

  return (
    <section className="bg-light px-6 py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

        <div>
          <p className="mb-4 font-semibold text-primary">
            <span className="mr-2">✦</span>
            AI-Powered Local Service Finder
          </p>

          <h1 className="heading-font text-4xl font-extrabold leading-tight text-dark md:text-6xl">
            Find Trusted Local Professionals
            <span className="text-primary"> Near You</span>
          </h1>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            Discover reliable local service professionals with
            intelligent search and AI-powered recommendations.
          </p>

          <div className="mt-8 flex flex-col gap-3 rounded-2xl bg-white p-3 shadow-lg sm:flex-row">
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSearch();
              }}
              placeholder="What service do you need?"
              className="min-w-0 flex-1 rounded-xl px-4 py-3 outline-none"
            />

            <button
              type="button"
              onClick={handleSearch}
              className="flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-white hover:opacity-90"
            >
              <Search size={19} />
              Search
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleVoiceSearch}
              className="flex items-center gap-2 rounded-xl border border-primary px-4 py-3 font-medium text-primary hover:bg-accent"
            >
              <Mic size={18} />
              Voice Search
            </button>

            <button
              type="button"
              onClick={() => navigate("/ai/image-diagnosis")}
              className="flex items-center gap-2 rounded-xl border border-primary px-4 py-3 font-medium text-primary hover:bg-accent"
            >
              <ImagePlus size={18} />
              Upload Image
            </button>
          </div>

          {voiceMessage && (
            <p className="mt-3 text-sm text-gray-600" role="status">
              {voiceMessage}
            </p>
          )}
        </div>

        <div className="flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=900"
            alt="Professional home service"
            className="w-full max-w-xl rounded-3xl object-cover shadow-xl"
          />
        </div>

      </div>
    </section>
  );
}

export default Hero;
