import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-emerald-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 text-6xl">🌊</div>
        <div className="absolute top-32 right-20 text-4xl">🐠</div>
        <div className="absolute bottom-40 left-1/4 text-5xl">🪸</div>
        <div className="absolute bottom-20 right-10 text-3xl">🧜‍♀️</div>
        <div className="absolute top-1/2 left-1/3 text-4xl">🌴</div>
        <div className="absolute top-1/4 right-1/3 text-3xl">🐚</div>
      </div>
      
      <div className="container mx-auto px-4 py-16 relative z-10">
        <header className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-teal-800 mb-4">
            🧜‍♀️ Mermaid in the Jungle
          </h1>
          <p className="text-xl text-cyan-600 max-w-2xl mx-auto">
            Dive into your aquatic plant sanctuary. Where underwater dreams meet jungle reality in perfect harmony.
          </p>
        </header>

        <main className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-xl p-6 shadow-lg border border-teal-100 hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">🌊</div>
            <h3 className="text-xl font-semibold text-teal-800 mb-3">Repotting Tracker</h3>
            <p className="text-cyan-600">
              Keep track of your plant repotting schedule, propagation progress, and soil management like a true aquatic gardener.
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg border border-teal-100 hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">🪸</div>
            <h3 className="text-xl font-semibold text-teal-800 mb-3">Aquatic Collection</h3>
            <p className="text-cyan-600">
              Dive deep into your plant collection. From aquatic plants to jungle tropicals in your underwater paradise.
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg border border-teal-100 hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">🐠</div>
            <h3 className="text-xl font-semibold text-teal-800 mb-3">Care Journal</h3>
            <p className="text-cyan-600">
              Document your underwater garden journey, track growth patterns, and create a living log of your aquatic sanctuary.
            </p>
          </div>
        </main>

        <section className="text-center">
          <h2 className="text-3xl font-bold text-teal-800 mb-8">Dive Into Your Plant Paradise</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/repotting" className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-full font-semibold transition-colors inline-block">
              🌊 Repotting Tracker
            </Link>
            <button className="border-2 border-teal-600 text-teal-600 hover:bg-teal-600 hover:text-white px-8 py-3 rounded-full font-semibold transition-colors">
              🧜‍♀️ Plant Care Guide
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
