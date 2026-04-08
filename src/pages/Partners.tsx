import { motion } from 'motion/react';
import { Handshake, Globe, ShieldCheck, Award, ArrowRight } from 'lucide-react';

const Partners = () => {
  const partners = [
    {
      name: "Tenaris",
      country: "Luxembourg / Global",
      specialty: "Seamless & Welded Steel Pipes",
      logo: "https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&q=80&w=400",
      desc: "A leading global manufacturer and supplier of steel pipes and related services for the world's energy industry."
    },
    {
      name: "Vallourec",
      country: "France",
      specialty: "Premium Tubular Solutions",
      logo: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=400",
      desc: "World leader in premium tubular solutions primarily serving the energy markets (oil and gas, low-carbon energy)."
    },
    {
      name: "Nippon Steel",
      country: "Japan",
      specialty: "High-Performance Steel",
      logo: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=400",
      desc: "One of the world's largest steel producers, known for advanced technology and high-quality steel products."
    },
    {
      name: "Ulma Forja",
      country: "Spain",
      specialty: "Forged Flanges",
      logo: "https://images.unsplash.com/photo-1535813543269-7328ec13954e?auto=format&fit=crop&q=80&w=400",
      desc: "A global leader in the manufacture of forged flanges and high-specification forged components."
    },
    {
      name: "Both-Well",
      country: "Taiwan",
      specialty: "Forged Steel Fittings",
      logo: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=400",
      desc: "Specialized in high-pressure forged steel fittings for the petrochemical and power industries."
    },
    {
      name: "Kitz Corporation",
      country: "Japan",
      specialty: "Industrial Valves",
      logo: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=400",
      desc: "Manufacturer of a wide range of valves for industrial applications, known for precision and reliability."
    },
    {
      name: "Benteler Steel/Tube",
      country: "Germany",
      specialty: "Seamless Steel Tubes",
      logo: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=400",
      desc: "Develops and produces high-quality seamless and welded steel tubes for the energy and automotive sectors."
    },
    {
      name: "Erne Fittings",
      country: "Austria",
      specialty: "Butt-Weld Fittings",
      logo: "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&q=80&w=400",
      desc: "The world's leading provider of butt-weld fittings for permanent pipe connections."
    }
  ];

  return (
    <div className="bg-white pt-32 pb-24">
      {/* Header Section */}
      <section className="px-6 mb-24">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[2px] bg-accent"></div>
              <h2 className="text-accent text-xs font-black tracking-[0.4em] uppercase">Global Network</h2>
            </div>
            <h1 className="text-6xl md:text-8xl font-display font-extrabold text-industrial-100 leading-[0.9] tracking-tighter mb-10">
              OUR STRATEGIC <br />
              <span className="text-accent">PARTNERS</span>
            </h1>
            <p className="text-industrial-400 text-xl leading-relaxed font-medium">
              We collaborate with the world's most prestigious manufacturers to ensure that every component we supply meets the highest international benchmarks of quality and safety.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Partners Grid */}
      <section className="px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {partners.map((partner, idx) => (
              <motion.div
                key={partner.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="group bg-industrial-900 border border-industrial-800 rounded-sm overflow-hidden hover:border-accent/50 transition-all flex flex-col md:flex-row shadow-sm hover:shadow-xl"
              >
                <div className="md:w-1/3 h-48 md:h-auto relative overflow-hidden bg-white">
                  <img 
                    src={partner.logo} 
                    alt={partner.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 opacity-80 group-hover:opacity-100"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-accent/5 mix-blend-overlay"></div>
                </div>
                <div className="p-10 md:w-2/3 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-3xl font-display font-extrabold text-industrial-100 tracking-tight group-hover:text-accent transition-colors">
                        {partner.name}
                      </h3>
                      <span className="text-[10px] font-black text-accent border border-accent/30 px-2 py-1 rounded-sm uppercase tracking-widest">
                        {partner.country}
                      </span>
                    </div>
                    <p className="text-accent text-[10px] font-black uppercase tracking-widest mb-6">
                      {partner.specialty}
                    </p>
                    <p className="text-industrial-500 text-sm leading-relaxed font-medium mb-8">
                      {partner.desc}
                    </p>
                  </div>
                  <button className="flex items-center gap-2 text-industrial-100 font-black text-[10px] tracking-[0.2em] hover:text-accent transition-colors">
                    LEARN MORE <ArrowRight size={14} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="px-6 py-32 mt-24 bg-industrial-900 border-y border-industrial-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none steel-texture"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-sm bg-accent/10 text-accent mb-10"
          >
            <ShieldCheck size={40} />
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-display font-extrabold text-industrial-100 tracking-tighter mb-8">
            UNCOMPROMISING <span className="text-accent">QUALITY</span> STANDARDS
          </h2>
          <p className="max-w-3xl mx-auto text-industrial-500 text-lg leading-relaxed font-medium mb-16">
            Our partnerships are built on a foundation of technical excellence. Every manufacturer in our network is rigorously vetted to ensure compliance with ASTM, ASME, API, and DIN standards.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 max-w-4xl mx-auto">
            {[
              { label: 'Traceability', value: '100%' },
              { label: 'Certified Partners', value: 'ISO' },
              { label: 'Technical Support', value: '24/7' }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="space-y-4"
              >
                <div className="text-accent font-display font-black text-4xl">{item.value}</div>
                <div className="text-industrial-100 font-black text-xs tracking-widest uppercase">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Partners;
