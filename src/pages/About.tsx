import { motion } from 'motion/react';
import { ShieldCheck, Target, Eye, Award, Users, Globe, Building2, History } from 'lucide-react';

const About = () => {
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
              <h2 className="text-accent text-xs font-black tracking-[0.4em] uppercase">Our Legacy</h2>
            </div>
            <h1 className="text-6xl md:text-8xl font-display font-extrabold text-industrial-100 leading-[0.9] tracking-tighter mb-10">
              DECADES OF <br />
              <span className="text-accent">INDUSTRIAL</span> TRUST
            </h1>
            <p className="text-industrial-400 text-xl leading-relaxed font-medium">
              Established in 1992, Atiq Al Dhaheri & Co. LLC (AADTRA) has evolved into a strategic pillar of industrial supply, powering the most critical infrastructure projects across the GCC.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="px-6 py-32 bg-industrial-900 border-y border-industrial-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none steel-texture"></div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative rounded-sm overflow-hidden border border-industrial-800 group shadow-2xl">
              <div className="absolute inset-0 bg-accent/5 mix-blend-overlay group-hover:bg-transparent transition-all duration-700"></div>
              <img 
                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=1000" 
                alt="Industrial Supply Chain" 
                className="w-full aspect-video object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h3 className="text-4xl font-display font-extrabold text-industrial-100 tracking-tight">Pioneering Supply Since 1992</h3>
            <p className="text-industrial-400 leading-relaxed text-lg font-medium">
              AADTRA was founded with a mission to provide the Middle East with world-class piping materials. Today, we stand as an ISO 9001:2015 certified leader, managing a massive inventory that serves as the lifeblood for oil, gas, and marine engineering sectors.
            </p>
            <p className="text-industrial-500 leading-relaxed font-medium">
              Our strength lies in our global sourcing network and our deep technical understanding of international standards including ASTM, ASME, API, and DIN. We don't just supply materials; we provide the certainty that your infrastructure is built to last.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-8">
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-sm bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all">
                  <Award size={24} />
                </div>
                <span className="text-industrial-100 font-black text-xs tracking-widest">ISO CERTIFIED</span>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-sm bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all">
                  <Building2 size={24} />
                </div>
                <span className="text-industrial-100 font-black text-xs tracking-widest">UAE HEADQUARTERS</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="px-6 py-32 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-12 bg-industrial-900 border border-industrial-800 rounded-sm relative overflow-hidden group hover:border-accent/30 transition-all shadow-sm hover:shadow-xl"
          >
            <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity text-industrial-100">
              <Target size={120} />
            </div>
            <div className="w-16 h-16 rounded-sm bg-accent/10 flex items-center justify-center text-accent mb-10">
              <Target size={32} />
            </div>
            <h4 className="text-3xl font-display font-extrabold text-industrial-100 mb-6 tracking-tight">Our Mission</h4>
            <p className="text-industrial-500 leading-relaxed font-medium">
              To provide the industrial sector with high-quality piping solutions through global sourcing, technical excellence, and efficient logistics, ensuring our clients' projects are built on a foundation of strength.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="p-12 bg-industrial-900 border border-industrial-800 rounded-sm relative overflow-hidden group hover:border-accent/30 transition-all shadow-sm hover:shadow-xl"
          >
            <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity text-industrial-100">
              <Eye size={120} />
            </div>
            <div className="w-16 h-16 rounded-sm bg-accent/10 flex items-center justify-center text-accent mb-10">
              <Eye size={32} />
            </div>
            <h4 className="text-3xl font-display font-extrabold text-industrial-100 mb-6 tracking-tight">Our Vision</h4>
            <p className="text-industrial-500 leading-relaxed font-medium">
              To be the most trusted and preferred partner for industrial piping materials in the GCC, recognized for our integrity, vast inventory, and commitment to the region's industrial growth.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Strengths */}
      <section className="px-6 py-32 bg-industrial-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '60px 60px' }}></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-24">
            <div className="inline-block h-[2px] w-20 bg-accent mb-8"></div>
            <h3 className="text-5xl md:text-7xl font-display font-extrabold text-industrial-100 tracking-tighter">OUR COMPETITIVE EDGE</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: 'Global Sourcing', icon: Globe, desc: 'Direct partnerships with leading manufacturers from Europe, USA, and Asia.' },
              { title: 'Vast Inventory', icon: Building2, desc: 'Extensive stock of pipes, fittings, and valves ready for immediate dispatch.' },
              { title: 'Technical Expertise', icon: Users, desc: 'Experienced sales and technical teams to assist with complex specifications.' }
            ].map((strength, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="text-center p-10 bg-white border border-industrial-800 rounded-sm shadow-sm hover:shadow-2xl hover:border-accent/30 transition-all group"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-sm bg-industrial-900 text-accent mb-8 group-hover:bg-accent group-hover:text-white transition-all">
                  <strength.icon size={36} />
                </div>
                <h4 className="text-2xl font-display font-extrabold text-industrial-100 mb-6 tracking-tight group-hover:text-accent transition-colors">{strength.title}</h4>
                <p className="text-industrial-500 text-sm leading-relaxed font-medium">
                  {strength.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
