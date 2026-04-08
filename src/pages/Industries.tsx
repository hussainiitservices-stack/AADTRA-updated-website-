import { motion } from 'motion/react';
import { Droplets, Ship, Zap, Construction, ArrowRight, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

const Industries = () => {
  const industries = [
    {
      id: 'oil-gas',
      name: 'Oil & Gas',
      icon: Droplets,
      image: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&q=80&w=1200',
      desc: 'Comprehensive piping solutions for upstream exploration, midstream transport, and downstream refining.',
      points: ['High-pressure seamless pipes', 'API 5L line pipes', 'Corrosion-resistant alloys', 'High-temp valves & fittings']
    },
    {
      id: 'marine',
      name: 'Marine Engineering',
      icon: Ship,
      image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=1200',
      desc: 'Specialized materials for shipbuilding, offshore platforms, and coastal infrastructure.',
      points: ['Marine grade stainless steel', 'Cu-Ni piping systems', 'Offshore structural steel', 'Ballast system components']
    },
    {
      id: 'power',
      name: 'Power Generation',
      icon: Zap,
      image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=1200',
      desc: 'Critical components for thermal, nuclear, and renewable energy plants.',
      points: ['High-pressure steam pipes', 'Alloy steel P91/P92', 'Boiler tubes & fittings', 'Heat exchanger components']
    },
    {
      id: 'construction',
      name: 'Infrastructure',
      icon: Construction,
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1200',
      desc: 'Structural steel and piping for large-scale commercial and industrial construction.',
      points: ['Structural hollow sections', 'Water distribution pipes', 'Firefighting systems', 'HVAC piping networks']
    }
  ];

  return (
    <div className="bg-white pt-32 pb-24">
      <section className="px-6 mb-24">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[2px] bg-accent"></div>
              <h2 className="text-accent text-xs font-black tracking-[0.4em] uppercase">Sectors We Serve</h2>
            </div>
            <h1 className="text-6xl md:text-8xl font-display font-extrabold text-industrial-100 leading-[0.9] tracking-tighter mb-10">
              EXPERTISE ACROSS <br />
              <span className="text-accent">CRITICAL</span> INDUSTRIES
            </h1>
            <p className="text-industrial-400 text-xl leading-relaxed font-medium">
              AADTRA provides specialized piping solutions tailored to the unique technical and regulatory requirements of the world's most demanding industries.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="px-6 space-y-48">
        {industries.map((ind, idx) => (
          <div key={ind.id} className="max-w-7xl mx-auto">
            <div className={cn(
              "flex flex-col lg:items-center gap-20",
              idx % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
            )}>
              <motion.div 
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="flex-1"
              >
                <div className="relative group">
                  <div className="absolute -inset-4 bg-accent/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative rounded-sm overflow-hidden border border-industrial-800 aspect-video shadow-sm group-hover:shadow-2xl transition-all duration-700">
                    <img 
                      src={ind.image} 
                      alt={ind.name} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 grayscale group-hover:grayscale-0"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: idx % 2 === 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="flex-1 space-y-10"
              >
                <div className="w-16 h-16 rounded-sm bg-accent/10 flex items-center justify-center text-accent">
                  <ind.icon size={32} />
                </div>
                <h3 className="text-5xl font-display font-extrabold text-industrial-100 tracking-tighter">{ind.name}</h3>
                <p className="text-industrial-400 text-lg leading-relaxed font-medium">
                  {ind.desc}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {ind.points.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-center gap-4 text-industrial-500 text-sm font-bold tracking-tight">
                      <div className="w-2 h-2 rounded-full bg-accent"></div>
                      {point}
                    </li>
                  ))}
                </ul>
                <button className="group inline-flex items-center gap-3 text-industrial-100 font-black text-xs tracking-widest hover:text-accent transition-all">
                  VIEW RELATED PRODUCTS <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </motion.div>
            </div>
          </div>
        ))}
      </section>

      {/* Trust Banner */}
      <section className="px-6 mt-48">
        <div className="max-w-7xl mx-auto bg-industrial-900 border border-industrial-800 p-20 rounded-sm text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.02] pointer-events-none steel-texture"></div>
          <h3 className="text-4xl md:text-5xl font-display font-extrabold text-industrial-100 mb-8 tracking-tighter relative z-10">PARTNERING WITH <span className="text-accent">GLOBAL</span> GIANTS</h3>
          <p className="text-industrial-500 max-w-2xl mx-auto mb-16 font-medium relative z-10">
            Our materials are trusted by major national oil companies, international contractors, and leading engineering firms across the GCC.
          </p>
          <div className="flex flex-wrap justify-center gap-12 opacity-40 grayscale hover:grayscale-0 transition-all duration-700 relative z-10">
            {/* Placeholder for client logos */}
            <div className="text-2xl font-black text-industrial-100 tracking-tighter">ADNOC</div>
            <div className="text-2xl font-black text-industrial-100 tracking-tighter">SAUDI ARAMCO</div>
            <div className="text-2xl font-black text-industrial-100 tracking-tighter">SHELL</div>
            <div className="text-2xl font-black text-industrial-100 tracking-tighter">BP</div>
            <div className="text-2xl font-black text-industrial-100 tracking-tighter">TOTAL</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Industries;
