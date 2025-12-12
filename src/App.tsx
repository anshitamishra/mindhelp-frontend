import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeatureCard from "./components/FeatureCard";
import ContactModal from "./components/ContactModal";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 antialiased">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* HERO */}
        <div className="animate-fade-in">
          <Hero />
        </div>

        {/* FEATURES */}
        <section
          id="features"
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
          aria-label="Key features"
        >
          <div className="animate-feature-1">
            <FeatureCard
              title="Daily Check-ins"
              desc="Quick mood tracking and short notes."
              icon="📝"
            />
          </div>

          <div className="animate-feature-2">
            <FeatureCard
              title="Confidential Chats"
              desc="Personal journaling and safe conversations."
              icon="🔒"
            />
          </div>

          <div className="animate-feature-3">
            <FeatureCard
              title="Guided Exercises"
              desc="Breathing and grounding activities."
              icon="🌿"
            />
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="mt-14">
          <h3 className="text-xl font-semibold mb-4">Contact</h3>
          <ContactModal />
        </section>
      </main>

      {/* FOOTER */}
      <footer className="py-8 text-center text-sm text-gray-500">
        Built for Frontend Assignment • <span className="font-medium">Anshita Mishra</span>
      </footer>

      {/* ANIMATIONS */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: none; }
        }
        .animate-fade-in { animation: fadeIn 0.6s ease both; }

        @keyframes featureFade {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        .animate-feature-1 { animation: featureFade 0.5s ease forwards; }
        .animate-feature-2 { animation: featureFade 0.7s ease forwards; }
        .animate-feature-3 { animation: featureFade 0.9s ease forwards; }
      `}</style>
    </div>
  );
}
