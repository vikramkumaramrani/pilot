
import React from 'react';

const CertCard: React.FC<{ title: string; subtitle: string; icon: string }> = ({ title, subtitle, icon }) => (
  <div className="bg-aviation-navy border border-white/5 p-6 rounded-sm hover:border-aviation-gold transition-all duration-300 hover:-translate-y-2 group shadow-xl">
    <div className="w-16 h-16 bg-aviation-navyLight rounded-full flex items-center justify-center mb-6 mx-auto group-hover:bg-aviation-gold transition-colors duration-500">
      <i className={`fas ${icon} text-2xl text-aviation-gold group-hover:text-aviation-navy`}></i>
    </div>
    <h5 className="text-center font-bold text-lg text-white mb-2">{title}</h5>
    <p className="text-center text-slate-500 text-sm uppercase tracking-widest">{subtitle}</p>
  </div>
);

const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-24 bg-aviation-navy">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h4 className="text-aviation-sky font-bold uppercase tracking-widest text-sm mb-4">Credentials</h4>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-white">Licenses & Certifications</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <CertCard title="ATPL License" subtitle="ICAO/EASA Standards" icon="fa-id-card" />
          <CertCard title="Type Rating" subtitle="Airbus A320 / A321" icon="fa-plane" />
          <CertCard title="Type Rating" subtitle="Boeing 737-800 NG" icon="fa-plane-arrival" />
          <CertCard title="ICAO English" subtitle="Level 6 (Expert)" icon="fa-language" />
          <CertCard title="Class 1 Medical" subtitle="Current & Valid" icon="fa-heartpulse" />
          <CertCard title="CRM Certified" subtitle="Crew Resource Mgmt" icon="fa-users" />
          <CertCard title="LVP Certified" subtitle="Low Visibility Ops" icon="fa-cloud-meatball" />
          <CertCard title="RNP AR" subtitle="Approach Certified" icon="fa-compass" />
        </div>
      </div>
    </section>
  );
};

export default Certifications;
