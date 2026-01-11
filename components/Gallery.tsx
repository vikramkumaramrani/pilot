
import React from 'react';

const Gallery: React.FC = () => {
  const images = [
    { src: 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&q=80&w=800', category: 'Cockpit' },
    { src: 'https://images.unsplash.com/photo-1520437358207-323b43b50729?auto=format&fit=crop&q=80&w=800', category: 'Travel' },
    { src: 'https://images.unsplash.com/photo-1436491865332-7a61a109c0f3?auto=format&fit=crop&q=80&w=800', category: 'Aircraft' },
    { src: 'https://images.unsplash.com/photo-1483375801503-374c5f660610?auto=format&fit=crop&q=80&w=800', category: 'Night Flight' },
    { src: 'https://images.unsplash.com/photo-1464037862646-647f1856d544?auto=format&fit=crop&q=80&w=800', category: 'Clouds' },
    { src: 'https://images.unsplash.com/photo-1530521954074-e64f6810b32d?auto=format&fit=crop&q=80&w=800', category: 'Airport' },
  ];

  return (
    <section id="gallery" className="py-24 bg-aviation-navy">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h4 className="text-aviation-sky font-bold uppercase tracking-widest text-sm mb-4">Perspective</h4>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-white">Life at 35,000 Feet</h3>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((img, idx) => (
            <div key={idx} className="relative group overflow-hidden rounded-sm break-inside-avoid shadow-2xl">
              <img 
                src={img.src} 
                alt={`Gallery ${idx}`} 
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-aviation-navy/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center flex-col p-6">
                <span className="text-aviation-gold font-bold uppercase tracking-widest text-xs mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  {img.category}
                </span>
                <div className="w-12 h-px bg-white/20 mb-4 scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                <i className="fas fa-expand text-white text-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200"></i>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
