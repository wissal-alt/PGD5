import { Sparkles } from 'lucide-react';

export default function RareFinds() {
  return (
    <section id="rarefinds" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-stone-50 via-white to-amber-50 py-20 pt-32">
      <div
        className="absolute top-0 left-0 right-0 pointer-events-none z-10 section-fade-top-stone"
        style={{
          height: '100px'
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none z-10 section-fade-bottom-amber"
        style={{
          height: '100px'
        }}
      />
      <div className="max-w-6xl mx-auto px-6 relative z-20">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center mb-4">
            <Sparkles size={48} className="text-gray-900" />
          </div>

          <h2
            className="text-5xl sm:text-6xl md:text-7xl font-bold text-gray-900 mb-6"
            style={{ fontFamily: 'Volkhov, serif' }}
          >
            From Hands to Art
          </h2>

          <p
            className="text-2xl sm:text-3xl text-gray-700 max-w-3xl mx-auto"
            style={{ fontFamily: 'Tinos, serif' }}
          >
            Where nature's raw beauty meets our hands' devotion, every grain shaped, every curve crafted, revealing the art and soul behind every PGD masterpiece.
          </p>
        </div>
      </div>
    </section>
  );
}
