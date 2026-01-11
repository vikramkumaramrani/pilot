
import React from 'react';

const ExperienceCard: React.FC<{
  title: string;
  subtitle: string;
  hours: string;
  details: string[];
  icon: string;
}> = ({ title, subtitle, hours, details, icon }) => (
  <div className="group bg-aviation-navyLight p-8 border-l-4 border-aviation-gold hover:bg-slate-800 transition-all duration-300 hover:translate-x-2">
    <div className="flex items-start justify-between mb-6">
      <div>
        <h4 className="text-2xl font-bold text-white mb-1">{title}</h4>
        <p className="text-aviation-sky font-medium">{subtitle}</p>
      </div>
      <div className="w-12 h-12 rounded-full bg-aviation-navy flex items-center justify-center text-aviation-gold group-hover:bg-aviation-gold group-hover:text-aviation-navy transition-colors">
        <i className={`fas ${icon} text-xl`}></i>
      </div>
    </div>
    <div className="mb-4">
      <span className="inline-block px-3 py-1 bg-aviation-gold/20 text-aviation-gold text-xs font-bold uppercase tracking-widest rounded-full">
        {hours} Experience
      </span>
    </div>
    <ul className="space-y-3">
      {details.map((item, idx) => (
        <li key={idx} className="flex items-start text-slate-400 text-sm">
          <i className="fas fa-check text-aviation-gold mt-1 mr-3 text-[10px]"></i>
          {item}
        </li>
      ))}
    </ul>
  </div>
);

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 relative bg-slate-900/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h4 className="text-aviation-gold font-bold uppercase tracking-[0.3em] text-sm mb-4">Flight Experience</h4>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-white">Career Trajectory</h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          <ExperienceCard 
            title="Senior Captain"
            subtitle="International Airways"
            hours="4,500+ Hours"
            icon="fa-award"
            details={[
              "Commanding Airbus A320 Family on long-haul European routes",
              "Supervising crew of up to 6 members",
              "Consistently achieved top-tier fuel efficiency targets",
              "Crisis management and emergency procedure leader"
            ]}
          />
          <ExperienceCard 
            title="First Officer"
            subtitle="Trans-Pacific Cargo"
            hours="2,500+ Hours"
            icon="fa-box"
            details={[
              "Boeing 737NG fleet operations across Asia-Pacific",
              "Specialized in high-altitude performance & cargo logistics",
              "Assisted in flight planning and dispatcher coordination",
              "Extensive night-flight and adverse weather experience"
            ]}
          />
        </div>

        {/* Timeline Visualization */}
        <div className="relative pt-10">
          <div className="absolute left-0 top-0 w-full h-px bg-white/10"></div>
          <div className="flex flex-wrap justify-between gap-10">
            {[
              { year: '2008', title: 'Private Pilot License', company: 'Aviation Academy' },
              { year: '2010', title: 'Commercial License', company: 'Global Flight School' },
              { year: '2013', title: 'First Officer', company: 'Regional Jetways' },
              { year: '2018', title: 'Captain Promotion', company: 'Trans-Atlantic Air' },
              { year: 'Present', title: 'Senior Captain', company: 'International Airways' },
            ].map((milestone, idx) => (
              <div key={idx} className="relative pt-10 group">
                <div className="absolute top-[-5px] left-0 w-3 h-3 rounded-full bg-aviation-gold group-hover:scale-150 transition-transform shadow-[0_0_10px_rgba(212,175,55,0.8)]"></div>
                <h5 className="text-aviation-gold font-bold text-lg mb-1">{milestone.year}</h5>
                <p className="text-white font-medium text-sm">{milestone.title}</p>
                <p className="text-slate-500 text-xs uppercase tracking-tighter">{milestone.company}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
