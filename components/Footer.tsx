
import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-aviation-navy border-t border-white/5 py-16">
      <div className="container mx-auto px-6 text-center">
        <div className="mb-10 flex flex-col items-center">
          <div className="w-16 h-16 bg-aviation-gold rounded-sm flex items-center justify-center mb-6">
            <i className="fas fa-plane-departure text-aviation-navy text-3xl"></i>
          </div>
          <h4 className="text-3xl font-serif font-bold text-white mb-2 uppercase tracking-tighter">
            Capt. James <span className="text-aviation-gold">Sterling</span>
          </h4>
          <p className="text-aviation-sky font-bold uppercase tracking-[0.3em] text-xs">International Airline Pilot</p>
        </div>

        <div className="flex flex-wrap justify-center gap-8 mb-12">
          {['About', 'Experience', 'Fleet', 'Stories', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="text-slate-500 hover:text-aviation-gold transition-colors text-sm font-medium uppercase tracking-widest"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="flex justify-center space-x-6 mb-12">
          <a href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center text-slate-400 hover:border-aviation-gold hover:text-aviation-gold transition-all duration-300 rounded-full">
            <i className="fab fa-linkedin-in"></i>
          </a>
          <a href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center text-slate-400 hover:border-aviation-gold hover:text-aviation-gold transition-all duration-300 rounded-full">
            <i className="fab fa-instagram"></i>
          </a>
          <a href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center text-slate-400 hover:border-aviation-gold hover:text-aviation-gold transition-all duration-300 rounded-full">
            <i className="fab fa-twitter"></i>
          </a>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-widest gap-4">
          <p>&copy; {currentYear} Captain James Sterling. All Rights Reserved.</p>
          <div className="flex items-center space-x-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Legal Notices</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
