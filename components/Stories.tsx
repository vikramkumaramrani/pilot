
import React from 'react';

const StoryCard: React.FC<{
  title: string;
  excerpt: string;
  image: string;
  date: string;
}> = ({ title, excerpt, image, date }) => (
  <div className="bg-aviation-navyLight border border-white/5 rounded-sm overflow-hidden group hover:border-aviation-gold transition-all duration-300">
    <div className="h-64 overflow-hidden relative">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute top-4 right-4 bg-aviation-gold text-aviation-navy text-[10px] font-bold uppercase tracking-widest px-3 py-1">
        {date}
      </div>
    </div>
    <div className="p-8">
      <h4 className="text-xl font-bold text-white mb-4 group-hover:text-aviation-gold transition-colors">{title}</h4>
      <p className="text-slate-400 text-sm leading-relaxed mb-6">{excerpt}</p>
      <a href="#" className="inline-flex items-center text-aviation-sky font-bold uppercase tracking-widest text-xs group/link">
        Read Story
        <i className="fas fa-arrow-right ml-2 transition-transform group-hover/link:translate-x-2"></i>
      </a>
    </div>
  </div>
);

const Stories: React.FC = () => {
  return (
    <section id="stories" className="py-24 bg-slate-900/80">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-4">
          <div>
            <h4 className="text-aviation-gold font-bold uppercase tracking-widest text-sm mb-4">Aviation Blog</h4>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-white">Flight Stories</h3>
          </div>
          <button className="text-white border-b-2 border-aviation-gold pb-1 font-bold uppercase tracking-widest text-xs hover:text-aviation-gold transition-colors">
            View All Posts
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <StoryCard 
            title="A Night Landing at Heathrow"
            excerpt="Navigating complex approach patterns during peak traffic hours in low visibility—a breakdown of the decision-making process."
            image="https://images.unsplash.com/photo-1490433029387-dd168293b48c?auto=format&fit=crop&q=80&w=800"
            date="Dec 12, 2024"
          />
          <StoryCard 
            title="Safety Through Turbulence"
            excerpt="Understanding the physics of air movement and why modern aviation makes even the roughest rides perfectly safe for everyone on board."
            image="https://images.unsplash.com/photo-1544911845-1f34a3eb46b1?auto=format&fit=crop&q=80&w=800"
            date="Nov 24, 2024"
          />
          <StoryCard 
            title="Modern Flight Deck Evolution"
            excerpt="How digital transition and automated flight control systems have transformed the role of a captain in the 21st century."
            image="https://images.unsplash.com/photo-1473862170180-84427c485aca?auto=format&fit=crop&q=80&w=800"
            date="Oct 15, 2024"
          />
        </div>
      </div>
    </section>
  );
};

export default Stories;
