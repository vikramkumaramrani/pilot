
import React, { useEffect, useState, useRef } from 'react';

const Counter: React.FC<{ end: number; duration: number; suffix?: string }> = ({ end, duration, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.5 }
    );
    if (elementRef.current) observer.observe(elementRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [end, duration, isVisible]);

  return <span ref={elementRef}>{count.toLocaleString()}{suffix}</span>;
};

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-aviation-navy overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Portrait Container */}
          <div className="relative w-full lg:w-1/2 group">
            <div className="absolute -top-10 -left-10 w-40 h-40 border-t-2 border-l-2 border-aviation-gold opacity-50"></div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 border-b-2 border-r-2 border-aviation-gold opacity-50"></div>
            <div className="relative z-10 overflow-hidden rounded-sm shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=1200" 
                alt="Captain James Sterling" 
                className="w-full h-auto object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
              />
            </div>
            <div className="absolute top-1/2 -right-8 -translate-y-1/2 hidden xl:block">
              <div className="bg-aviation-gold p-8 shadow-2xl">
                <p className="text-aviation-navy font-serif italic text-xl leading-relaxed">
                  "Safety is not just a procedure; it's a culture we cultivate at every altitude."
                </p>
              </div>
            </div>
          </div>

          {/* Bio Text */}
          <div className="w-full lg:w-1/2 space-y-8">
            <h4 className="text-aviation-sky font-bold uppercase tracking-widest text-sm">Professional Profile</h4>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-white leading-tight">
              Commanding the Skies with <br />
              <span className="text-aviation-gold italic">Precision & Integrity</span>
            </h3>
            <p className="text-slate-400 text-lg leading-relaxed">
              With over 15 years in international commercial aviation, I have dedicated my career to mastering the complex systems of modern aircraft while ensuring the highest standards of passenger safety. Currently serving as a Senior Captain on transcontinental routes.
            </p>
            <p className="text-slate-400 text-lg leading-relaxed">
              My leadership extends beyond the flight deck, mentoring first officers and contributing to corporate safety management systems. I believe in continuous learning and adapting to the evolving technological landscape of the aviation industry.
            </p>

            {/* Counters */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-white/10">
              <div className="text-center sm:text-left">
                <div className="text-4xl font-bold text-aviation-gold mb-1">
                  <Counter end={8500} duration={2000} suffix="+" />
                </div>
                <div className="text-xs uppercase tracking-widest text-slate-500 font-bold">Total Hours</div>
              </div>
              <div className="text-center sm:text-left">
                <div className="text-4xl font-bold text-aviation-gold mb-1">
                  <Counter end={48} duration={2000} />
                </div>
                <div className="text-xs uppercase tracking-widest text-slate-500 font-bold">Countries Flown</div>
              </div>
              <div className="text-center sm:text-left">
                <div className="text-4xl font-bold text-aviation-gold mb-1">
                  <Counter end={12} duration={2000} />
                </div>
                <div className="text-xs uppercase tracking-widest text-slate-500 font-bold">Aircraft Types</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
