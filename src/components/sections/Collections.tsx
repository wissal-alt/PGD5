import { Layers } from 'lucide-react';
import { useEffect, useState } from 'react';
import { parseCollectionsCSV, Collection } from '../../utils/collectionsParser';
import CircularGallery from '../ui/CircularGallery';

interface CollectionsProps {
  onSelectCategory: (category: string) => void;
}

export default function Collections({ onSelectCategory }: CollectionsProps) {
  const [collections, setCollections] = useState<Collection[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCollections() {
      setLoading(true);
      const data = await parseCollectionsCSV('/collections.csv');
      setCollections(data);
      setLoading(false);
    }
    loadCollections();
  }, []);

  const galleryItems = collections.map((collection) => ({
    image: collection.imageUrl,
    text: collection.category
  }));

  return (
    <section id="collections" className="relative min-h-screen flex items-center justify-center py-20 pt-32" style={{ background: 'var(--section-seam)' }}>
      <div
        className="absolute top-0 left-0 right-0 pointer-events-none z-10 section-fade-top-home"
        style={{
          height: '80px'
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none z-10 section-fade-bottom-amber"
        style={{
          height: '100px'
        }}
      />
      <div className="w-full relative z-20">
        <div className="text-center mb-16 max-w-7xl mx-auto px-4">
          <div className="inline-flex items-center justify-center mb-4">
            <Layers size={48} className="text-gray-900" />
          </div>

          <h2
            className="text-5xl sm:text-6xl md:text-7xl font-bold text-gray-900 mb-6"
            style={{ fontFamily: 'Volkhov, serif' }}
          >
            Curated with Care
          </h2>

          <p
            className="text-2xl sm:text-3xl text-gray-700 max-w-3xl mx-auto"
            style={{ fontFamily: 'Tinos, serif' }}
          >
            Thoughtfully selected pieces that reflect warmth, craftsmanship, and quiet elegance.
          </p>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
            <p className="mt-4 text-xl text-gray-600" style={{ fontFamily: 'Tinos, serif' }}>
              Loading collections...
            </p>
          </div>
        ) : (
          <div className="w-full" style={{ height: '600px', overflow: 'visible' }}>
            <CircularGallery
              items={galleryItems}
              bend={3}
              textColor="var(--text-color)"
              borderRadius={0.05}
              scrollEase={0.02}
            />
          </div>
        )}
      </div>
    </section>
  );
}
