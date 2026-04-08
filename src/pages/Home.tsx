import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Globe, Clock, ChevronRight, Factory, Droplets, Ship, Zap, Construction } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&q=80&w=2070" 
          alt="Industrial Piping Network" 
          className="w-full h-full object-cover opacity-[0.05] grayscale"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-transparent"></div>
        {/* Decorative industrial grid */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-[10px] font-black tracking-[0.2em] uppercase mb-8"
          >
            <ShieldCheck size={14} />
            ISO 9001:2015 CERTIFIED STOCKIST
          </motion.div>
          <h1 className="text-6xl md:text-8xl font-display font-extrabold text-industrial-100 leading-[0.95] mb-8 tracking-tighter">
            THE <span className="text-accent">STEEL</span> <br />
            CORE OF <br />
            INDUSTRY
          </h1>
          <p className="text-industrial-400 text-lg md:text-xl max-w-lg mb-12 leading-relaxed font-medium">
            Strategic stockist and global supplier of premium piping materials. Engineering excellence for Oil & Gas, Marine, and Infrastructure since 1992.
          </p>
          <div className="flex flex-wrap gap-5">
            <Link 
              to="/contact" 
              className="bg-accent hover:bg-accent-dark text-white px-10 py-5 rounded-sm font-black text-sm tracking-widest flex items-center gap-3 transition-all accent-glow hover:scale-105 active:scale-95"
            >
              REQUEST QUOTE <ArrowRight size={20} />
            </Link>
            <Link 
              to="/products" 
              className="bg-white hover:bg-industrial-50 border border-industrial-800 text-industrial-100 px-10 py-5 rounded-sm font-black text-sm tracking-widest transition-all hover:border-accent hover:text-accent shadow-sm"
            >
              EXPLORE INVENTORY
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
          className="hidden lg:block relative"
        >
          <div className="relative z-10 rounded-sm overflow-hidden border border-industrial-800 shadow-[0_40px_80px_rgba(0,0,0,0.1)] group">
            <div className="absolute inset-0 bg-accent/5 mix-blend-overlay group-hover:bg-transparent transition-all duration-700"></div>
            <img 
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1000" 
              alt="Steel Pipes Inventory" 
              className="w-full aspect-[4/5] object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Industrial accents */}
          <div className="absolute -top-6 -left-6 w-24 h-24 border-t-4 border-l-4 border-accent opacity-20"></div>
          <div className="absolute -bottom-6 -right-6 w-24 h-24 border-b-4 border-r-4 border-accent opacity-20"></div>
          <div className="absolute top-1/2 -right-12 w-24 h-[1px] bg-accent/20"></div>
        </motion.div>
      </div>
    </section>
  );
};

const TrustSection = () => {
  const stats = [
    { label: 'Years of Trust', value: '30+', icon: Clock },
    { label: 'Global Sourcing', value: '50+', icon: Globe },
    { label: 'Stock Categories', value: '1000+', icon: Factory },
    { label: 'Project Success', value: '500+', icon: ShieldCheck },
  ];

  return (
    <section className="py-24 bg-industrial-900 border-y border-industrial-800 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.02] pointer-events-none steel-texture"></div>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="group text-center lg:text-left"
            >
              <div className="flex flex-col items-center lg:items-start">
                <div className="text-5xl md:text-6xl font-display font-black text-industrial-100 mb-2 tracking-tighter group-hover:text-accent transition-colors">
                  {stat.value}
                </div>
                <div className="h-[2px] w-12 bg-accent mb-4 transition-all group-hover:w-20"></div>
                <div className="text-industrial-500 text-[10px] uppercase tracking-[0.3em] font-black">
                  {stat.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProductCategories = () => {
  const categories = [
    {
      title: 'Steel Pipes',
      desc: 'Seamless, ERW, and LSAW pipes in all grades and international standards.',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800',
      link: '/products'
    },
    {
      title: 'Pipe Fittings',
      desc: 'High-precision Buttweld and Forged fittings for critical industrial systems.',
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800',
      link: '/products'
    },
    {
      title: 'Industrial Flanges',
      desc: 'Comprehensive range of ANSI, API, and DIN flanges for all pressure classes.',
      image: 'https://images.unsplash.com/photo-1535813543269-7328ec13954e?auto=format&fit=crop&q=80&w=800',
      link: '/products'
    },
    {
      title: 'Valves & Controls',
      desc: 'Gate, Globe, Check, and Ball valves for oil, gas, and marine applications.',
      image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=800',
      link: '/products'
    }
  ];

  return (
    <section className="py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[2px] bg-accent"></div>
              <h2 className="text-accent text-xs font-black tracking-[0.4em] uppercase">Core Inventory</h2>
            </div>
            <h3 className="text-5xl md:text-6xl font-display font-extrabold text-industrial-100 leading-[0.9] tracking-tighter">
              ENGINEERED FOR <br />
              <span className="text-accent">EXTREME</span> PERFORMANCE
            </h3>
          </div>
          <Link to="/products" className="group flex items-center gap-4 text-industrial-100 font-black text-sm tracking-widest hover:text-accent transition-all">
            VIEW FULL CATALOG <div className="w-10 h-10 rounded-full border border-industrial-800 flex items-center justify-center group-hover:border-accent group-hover:bg-accent group-hover:text-white transition-all"><ArrowRight size={18} /></div>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="group relative h-[500px] overflow-hidden rounded-sm border border-industrial-800 bg-industrial-900"
            >
              <img 
                src={cat.image} 
                alt={cat.title} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-80 grayscale group-hover:grayscale-0 group-hover:opacity-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-10">
                <div className="text-accent text-[10px] font-black tracking-[0.3em] uppercase mb-4 opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
                  CATEGORY 0{idx + 1}
                </div>
                <h4 className="text-3xl font-display font-extrabold text-industrial-100 mb-4 tracking-tighter group-hover:text-accent transition-colors">{cat.title}</h4>
                <p className="text-industrial-400 text-sm mb-8 line-clamp-2 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0 font-medium">
                  {cat.desc}
                </p>
                <Link 
                  to="/products" 
                  className="inline-flex items-center gap-3 text-industrial-100 font-black text-xs tracking-widest group-hover:text-accent transition-colors"
                >
                  SPECIFICATIONS <ChevronRight size={16} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const IndustriesServed = () => {
  const industries = [
    { name: 'Oil & Gas', icon: Droplets, desc: 'Upstream, midstream, and downstream infrastructure.' },
    { name: 'Marine', icon: Ship, desc: 'Shipbuilding and offshore engineering components.' },
    { name: 'Power', icon: Zap, desc: 'Thermal and renewable energy plant piping.' },
    { name: 'Construction', icon: Construction, desc: 'Structural steel and heavy industrial building.' }
  ];

  return (
    <section className="py-32 px-6 bg-industrial-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(90deg, #000 1px, transparent 1px), linear-gradient(#000 1px, transparent 1px)', backgroundSize: '100px 100px' }}></div>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-24">
          <div className="inline-block h-[2px] w-20 bg-accent mb-8"></div>
          <h3 className="text-5xl md:text-7xl font-display font-extrabold text-industrial-100 tracking-tighter mb-6">
            SERVING <span className="text-accent">GLOBAL</span> GIANTS
          </h3>
          <p className="text-industrial-500 max-w-2xl mx-auto text-lg font-medium">
            Providing critical components for the world's most demanding industrial environments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {industries.map((ind, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="p-12 bg-white border border-industrial-800 transition-all group shadow-sm hover:shadow-xl hover:border-accent/30"
            >
              <div className="w-16 h-16 rounded-sm bg-industrial-900 flex items-center justify-center text-industrial-500 group-hover:text-accent group-hover:bg-accent/10 transition-all mb-8">
                <ind.icon size={32} />
              </div>
              <h4 className="text-2xl font-display font-extrabold text-industrial-100 mb-4 tracking-tight group-hover:text-accent transition-colors">{ind.name}</h4>
              <p className="text-industrial-500 text-sm leading-relaxed font-medium">
                {ind.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTASection = () => {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto relative rounded-sm overflow-hidden border border-industrial-800">
        <img 
          src="https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&q=80&w=2000" 
          alt="Industrial Background" 
          className="absolute inset-0 w-full h-full object-cover opacity-10 grayscale"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-accent/5"></div>
        <div className="relative z-10 py-24 px-12 text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-display font-extrabold text-industrial-100 mb-8 tracking-tighter">
            READY TO STRENGTHEN YOUR <span className="text-accent">INFRASTRUCTURE?</span>
          </h2>
          <p className="text-industrial-500 text-lg mb-12 font-medium">
            Get in touch with our technical sales team for a comprehensive quote on your next project.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link 
              to="/contact" 
              className="bg-accent hover:bg-accent-dark text-white px-12 py-5 rounded-sm font-black text-sm tracking-widest flex items-center gap-3 transition-all accent-glow"
            >
              REQUEST A QUOTE <ArrowRight size={20} />
            </Link>
            <a 
              href="tel:+97126727200" 
              className="bg-industrial-100 hover:bg-industrial-200 text-white px-12 py-5 rounded-sm font-black text-sm tracking-widest transition-all"
            >
              CALL US NOW
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const Home = () => {
  return (
    <div className="bg-industrial-950">
      <Hero />
      <TrustSection />
      <ProductCategories />
      <IndustriesServed />
      <CTASection />
    </div>
  );
};

export default Home;
