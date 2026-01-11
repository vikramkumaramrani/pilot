
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section 
      id="home" 
      className="relative h-screen flex items-center justify-center overflow-hidden parallax"
      style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1540339832862-47452993c66e?auto=format&fit=crop&q=80&w=2000")' }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-aviation-navy/80 via-aviation-navy/40 to-aviation-navy"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        <div className="animate-float mb-6">
           <i className="fas fa-plane text-aviation-gold/30 text-6xl"></i>
        </div>
        <h2 className="text-aviation-gold font-medium uppercase tracking-[0.3em] mb-4 text-sm md:text-base animate-pulse">
          Commercial Airline Pilot
        </h2>
        <h1 className="text-5xl md:text-8xl font-bold font-serif mb-6 tracking-tight">
          Captain James <br />
          <span className="text-aviation-sky">Sterling</span>
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-300 mb-10 leading-relaxed font-light">
          8,500+ Flight Hours | Senior Captain | Airbus A320 & Boeing 737 Certified
          <br />
          Dedicated to precision, safety, and operational excellence across the globe.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a 
            href="#experience" 
            className="px-8 py-4 bg-aviation-gold text-aviation-navy font-bold uppercase tracking-widest rounded-sm hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all duration-300 transform hover:-translate-y-1 w-full sm:w-auto text-center"
          >
            View Flight Experience
          </a>
          <a 
            href="#" 
            className="px-8 py-4 border border-white/20 hover:border-aviation-gold bg-white/5 backdrop-blur-md text-white font-bold uppercase tracking-widest rounded-sm transition-all duration-300 transform hover:-translate-y-1 w-full sm:w-auto text-center"
          >
            Download Resume (PDF)
          </a>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce">
        <span className="text-[10px] uppercase tracking-[0.5em] mb-2 opacity-50">Explore</span>
        <i className="fas fa-chevron-down text-aviation-gold"></i>
      </div>
    </section>
  );
};

export default Hero;
