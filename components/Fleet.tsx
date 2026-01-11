
import React from 'react';

const AircraftCard: React.FC<{
  name: string;
  image: string;
  range: string;
  hours: string;
  role: string;
  pax: string;
}> = ({ name, image, range, hours, role, pax }) => (
  <div className="relative group overflow-hidden rounded-sm aspect-[4/5] sm:aspect-[3/4]">
    <img 
      src={image} 
      alt={name} 
      className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-aviation-navy via-aviation-navy/20 to-transparent opacity-90"></div>
    
    <div className="absolute bottom-0 left-0 p-8 w-full transform transition-transform duration-500 group-hover:-translate-y-4">
      <h4 className="text-3xl font-serif font-bold text-white mb-2">{name}</h4>
      <div className="flex items-center space-x-4 mb-6">
        <span className="text-aviation-gold font-bold uppercase tracking-widest text-xs border border-aviation-gold/30 px-2 py-1">
          {role}
        </span>
      </div>
      
      {/* Specs revealed on hover */}
      <div className="grid grid-cols-2 gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
        <div>
          <p className="text-slate-500 text-[10px] uppercase tracking-widest mb-1">Max Range</p>
          <p className="text-white text-sm font-bold">{range}</p>
        </div>
        <div>
          <p className="text-slate-500 text-[10px] uppercase tracking-widest mb-1">Experience</p>
          <p className="text-white text-sm font-bold">{hours}</p>
        </div>
        <div>
          <p className="text-slate-500 text-[10px] uppercase tracking-widest mb-1">Pax Capacity</p>
          <p className="text-white text-sm font-bold">{pax}</p>
        </div>
        <div>
          <p className="text-slate-500 text-[10px] uppercase tracking-widest mb-1">Status</p>
          <p className="text-aviation-sky text-sm font-bold">Active Rating</p>
        </div>
      </div>
    </div>
  </div>
);

const Fleet: React.FC = () => {
  return (
    <section id="fleet" className="py-24 bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <div>
            <h4 className="text-aviation-gold font-bold uppercase tracking-widest text-sm mb-4">The Fleet</h4>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-white">Aircraft Mastery</h3>
          </div>
          <p className="max-w-md text-slate-400">
            Highly experienced in the world's most reliable narrow-body aircraft, operating in diverse global environments from busy hubs to challenging mountainous airports.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AircraftCard 
            name="Airbus A320 Family"
            image="https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?auto=format&fit=crop&q=80&w=1200"
            role="Current Command / Captain"
            range="6,150 km"
            hours="4,500+ Hours"
            pax="150 - 240"
          />
          <AircraftCard 
            name="Boeing 737 NG"
            image="https://images.unsplash.com/photo-1559268950-2d7ceb2eee35?auto=format&fit=crop&q=80&w=1200"
            role="Previous Command / Captain"
            range="5,765 km"
            hours="3,200+ Hours"
            pax="120 - 215"
          />
        </div>
      </div>
    </section>
  );
};

export default Fleet;
