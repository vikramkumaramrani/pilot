
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 relative bg-aviation-navy overflow-hidden">
      {/* Decorative World Map Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <img src="https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg" alt="" className="w-full h-full object-cover invert" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Info */}
            <div className="space-y-12">
              <div>
                <h4 className="text-aviation-gold font-bold uppercase tracking-widest text-sm mb-4">Get In Touch</h4>
                <h3 className="text-4xl md:text-5xl font-serif font-bold text-white mb-8">Let's Connect</h3>
                <p className="text-slate-400 text-lg leading-relaxed max-w-md">
                  Whether for professional recruitment inquiries, fleet management consultations, or aviation mentorship, I am always open to meaningful connections within the industry.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center space-x-6 group">
                  <div className="w-14 h-14 bg-aviation-navyLight border border-white/5 flex items-center justify-center text-aviation-gold group-hover:border-aviation-gold transition-colors">
                    <i className="fas fa-envelope text-xl"></i>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs uppercase tracking-widest mb-1">Email Me</p>
                    <a href="mailto:capt.sterling@aviation.com" className="text-white text-lg font-medium hover:text-aviation-sky transition-colors">capt.sterling@aviation.com</a>
                  </div>
                </div>

                <div className="flex items-center space-x-6 group">
                  <div className="w-14 h-14 bg-aviation-navyLight border border-white/5 flex items-center justify-center text-aviation-gold group-hover:border-aviation-gold transition-colors">
                    <i className="fab fa-linkedin-in text-xl"></i>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs uppercase tracking-widest mb-1">LinkedIn</p>
                    <a href="#" className="text-white text-lg font-medium hover:text-aviation-sky transition-colors">linkedin.com/in/captsterling</a>
                  </div>
                </div>

                <div className="flex items-center space-x-6 group">
                  <div className="w-14 h-14 bg-aviation-navyLight border border-white/5 flex items-center justify-center text-aviation-gold group-hover:border-aviation-gold transition-colors">
                    <i className="fab fa-instagram text-xl"></i>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs uppercase tracking-widest mb-1">Instagram</p>
                    <a href="#" className="text-white text-lg font-medium hover:text-aviation-sky transition-colors">@capt.skyview</a>
                  </div>
                </div>
              </div>

              <div className="p-8 bg-aviation-navyLight border-l-4 border-aviation-gold">
                <div className="flex items-center space-x-4 mb-4">
                  <i className="fas fa-location-dot text-aviation-gold"></i>
                  <span className="text-white font-bold uppercase tracking-widest text-xs">Based In</span>
                </div>
                <p className="text-slate-300">London, United Kingdom (LHR Hub)</p>
                <p className="text-slate-500 text-sm italic">Available for global relocation and assignments.</p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="glass p-10 shadow-2xl rounded-sm border border-white/5">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-slate-500 font-bold">Full Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-aviation-navy border border-white/10 p-4 text-white focus:outline-none focus:border-aviation-gold transition-colors"
                      placeholder="Your Name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-slate-500 font-bold">Email Address</label>
                    <input 
                      type="email" 
                      className="w-full bg-aviation-navy border border-white/10 p-4 text-white focus:outline-none focus:border-aviation-gold transition-colors"
                      placeholder="email@example.com"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-slate-500 font-bold">Subject</label>
                  <input 
                    type="text" 
                    className="w-full bg-aviation-navy border border-white/10 p-4 text-white focus:outline-none focus:border-aviation-gold transition-colors"
                    placeholder="Inquiry Type"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-slate-500 font-bold">Message</label>
                  <textarea 
                    rows={5}
                    className="w-full bg-aviation-navy border border-white/10 p-4 text-white focus:outline-none focus:border-aviation-gold transition-colors resize-none"
                    placeholder="Your message here..."
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full py-4 bg-aviation-gold text-aviation-navy font-bold uppercase tracking-[0.2em] hover:bg-white transition-all duration-300 transform active:scale-95 shadow-[0_10px_30px_-10px_rgba(212,175,55,0.4)]"
                >
                  Dispatch Message
                </button>
              </form>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
