import { motion } from 'motion/react';
import { Search, Filter, Download, ArrowRight, ChevronRight, ShieldCheck, Box, Layers, Disc, Settings } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../lib/utils';

const Products = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = [
    { name: 'All', icon: Box },
    { name: 'Steel Pipes', icon: Layers },
    { name: 'Fittings', icon: Settings },
    { name: 'Flanges', icon: Disc },
    { name: 'Valves', icon: ShieldCheck },
  ];

  const productList = [
    {
      id: 1,
      category: 'Steel Pipes',
      name: 'Carbon Steel Seamless Pipes',
      specs: 'ASTM A106 Gr. B, API 5L Gr. B/X42/X52',
      sizes: '1/2" to 24"',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 2,
      category: 'Steel Pipes',
      name: 'Stainless Steel Pipes',
      specs: 'ASTM A312 TP 304/304L, 316/316L',
      sizes: '1/2" to 12"',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 3,
      category: 'Fittings',
      name: 'Forged Steel Fittings',
      specs: 'ASTM A105, A182 F304/316',
      sizes: '1/2" to 4" (2000#, 3000#, 6000#)',
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 4,
      category: 'Flanges',
      name: 'Weld Neck Flanges',
      specs: 'ANSI B16.5, Class 150 to 2500',
      sizes: '1/2" to 48"',
      image: 'https://images.unsplash.com/photo-1535813543269-7328ec13954e?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 5,
      category: 'Valves',
      name: 'Cast Steel Gate Valves',
      specs: 'API 600, Class 150 to 1500',
      sizes: '2" to 24"',
      image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 6,
      category: 'Steel Pipes',
      name: 'Alloy Steel Pipes',
      specs: 'ASTM A335 P11, P22, P5, P9, P91',
      sizes: '1/2" to 24"',
      image: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&q=80&w=800'
    }
  ];

  const filteredProducts = activeCategory === 'All' 
    ? productList 
    : productList.filter(p => p.category === activeCategory);

  return (
    <div className="bg-white pt-32 pb-24">
      <section className="px-6 mb-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12 mb-16">
            <div className="max-w-2xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-[2px] bg-accent"></div>
                <h2 className="text-accent text-xs font-black tracking-[0.4em] uppercase">Product Catalog</h2>
              </div>
              <h1 className="text-6xl md:text-8xl font-display font-extrabold text-industrial-100 leading-[0.9] tracking-tighter">
                INDUSTRIAL <br />
                <span className="text-accent">INVENTORY</span>
              </h1>
            </div>
            <button className="group flex items-center gap-3 bg-industrial-900 border border-industrial-800 text-industrial-100 px-8 py-4 rounded-sm hover:bg-accent hover:text-white hover:border-accent transition-all font-black text-xs tracking-widest">
              <Download size={18} /> DOWNLOAD CATALOG
            </button>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-16">
            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={cn(
                  "flex items-center gap-3 px-8 py-4 rounded-sm font-black text-[10px] tracking-[0.2em] transition-all border",
                  activeCategory === cat.name 
                    ? "bg-accent border-accent text-white accent-glow" 
                    : "bg-industrial-900 border-industrial-800 text-industrial-500 hover:border-industrial-600"
                )}
              >
                <cat.icon size={16} />
                {cat.name.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05, duration: 0.5 }}
                viewport={{ once: true }}
                className="group bg-industrial-900 border border-industrial-800 rounded-sm overflow-hidden hover:border-accent/50 transition-all shadow-sm hover:shadow-xl"
              >
                <div className="h-72 overflow-hidden relative">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0 opacity-80 group-hover:opacity-100"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-6 left-6 bg-accent text-white text-[9px] font-black px-3 py-1.5 rounded-sm uppercase tracking-[0.2em] accent-glow">
                    {product.category}
                  </div>
                </div>
                <div className="p-10">
                  <h3 className="text-2xl font-display font-extrabold text-industrial-100 mb-6 group-hover:text-accent transition-colors tracking-tight">
                    {product.name}
                  </h3>
                  <div className="space-y-4 mb-10">
                    <div className="flex justify-between items-start text-xs">
                      <span className="text-industrial-500 font-bold uppercase tracking-widest">Specs:</span>
                      <span className="text-industrial-400 font-mono text-right max-w-[180px] font-medium">{product.specs}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-industrial-500 font-bold uppercase tracking-widest">Sizes:</span>
                      <span className="text-industrial-400 font-mono font-medium">{product.sizes}</span>
                    </div>
                  </div>
                  <button className="w-full bg-white border border-industrial-800 hover:bg-accent hover:border-accent hover:text-white text-industrial-100 font-black text-xs tracking-[0.2em] py-4 rounded-sm transition-all flex items-center justify-center gap-3 group/btn">
                    GET QUOTE <ArrowRight size={16} className="group-hover/btn:translate-x-2 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Support Banner */}
      <section className="px-6 mt-24">
        <div className="max-w-7xl mx-auto bg-industrial-900 border border-industrial-800 p-12 rounded-sm flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h4 className="text-2xl font-display font-extrabold text-industrial-100 mb-4 tracking-tight">NEED CUSTOM SPECIFICATIONS?</h4>
            <p className="text-industrial-500 font-medium">
              Our technical team can source materials to any international standard (ASTM, ASME, API, DIN, EN) and provide custom fabrication requirements.
            </p>
          </div>
          <button className="bg-accent hover:bg-accent-dark text-white px-10 py-4 rounded-sm font-black text-xs tracking-widest accent-glow transition-all">
            CONSULT AN EXPERT
          </button>
        </div>
      </section>
    </div>
  );
};

export default Products;
