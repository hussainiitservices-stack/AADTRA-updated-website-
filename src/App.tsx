import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, Mail, MapPin, ChevronRight, ArrowRight, Instagram, Linkedin, Twitter, Factory, ShieldCheck, Globe, Clock, Download } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from './lib/utils';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Industries from './pages/Industries';
import Contact from './pages/Contact';
import Partners from './pages/Partners';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'Partners', path: '/partners' },
    { name: 'Industries', path: '/industries' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "bg-white/95 backdrop-blur-lg border-b border-industrial-800 py-3 shadow-sm" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative flex items-center justify-center">
            <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center accent-glow transition-transform duration-500 group-hover:scale-110">
              <span className="text-white font-display font-black text-xl">A</span>
            </div>
            {/* Decorative pipe element inspired by logo */}
            <div className="absolute -top-1 -right-1 w-3 h-8 bg-industrial-500 rounded-full rotate-[30deg] opacity-40 group-hover:rotate-[45deg] transition-transform duration-500"></div>
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-display font-extrabold tracking-tighter leading-none text-industrial-100">AADTRA</span>
            <span className="text-[9px] uppercase tracking-[0.3em] text-industrial-500 font-bold">Atiq Al Dhaheri & Co.</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                "text-sm font-bold tracking-wide transition-colors hover:text-accent",
                location.pathname === link.path ? "text-accent" : "text-industrial-300"
              )}
            >
              {link.name.toUpperCase()}
            </Link>
          ))}
          <Link 
            to="/contact" 
            className="bg-accent hover:bg-accent-dark text-white px-6 py-2.5 rounded-sm text-xs font-black tracking-widest transition-all hover:scale-105 active:scale-95 accent-glow"
          >
            REQUEST QUOTE
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-industrial-100"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence mode="wait">
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-b border-industrial-800 p-6 flex flex-col gap-4 md:hidden shadow-xl"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "text-lg font-bold tracking-tight",
                  location.pathname === link.path ? "text-accent" : "text-industrial-300"
                )}
              >
                {link.name.toUpperCase()}
              </Link>
            ))}
            <Link 
              to="/contact" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="bg-accent text-white px-5 py-4 rounded-sm text-center font-black tracking-widest text-xs mt-2"
            >
              REQUEST QUOTE
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-industrial-900 border-t border-industrial-800 pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
        <div className="space-y-8">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-accent flex items-center justify-center rounded-sm accent-glow">
              <Factory className="text-white w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-display font-extrabold tracking-tighter leading-none text-industrial-100">AADTRA</span>
              <span className="text-[9px] uppercase tracking-[0.2em] text-industrial-500 font-bold">Atiq Al Dhaheri & Co.</span>
            </div>
          </Link>
          <p className="text-industrial-400 text-sm leading-relaxed font-medium">
            Leading stockist and supplier of premium steel piping materials for the Middle East and GCC markets since 1992.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-12 h-12 rounded-sm border border-industrial-800 flex items-center justify-center text-industrial-500 hover:bg-accent hover:border-accent hover:text-white transition-all">
              <Linkedin size={20} />
            </a>
            <a href="#" className="w-12 h-12 rounded-sm border border-industrial-800 flex items-center justify-center text-industrial-500 hover:bg-accent hover:border-accent hover:text-white transition-all">
              <Twitter size={20} />
            </a>
            <a href="#" className="w-12 h-12 rounded-sm border border-industrial-800 flex items-center justify-center text-industrial-500 hover:bg-accent hover:border-accent hover:text-white transition-all">
              <Instagram size={20} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-industrial-100 font-black mb-8 text-xs uppercase tracking-[0.3em]">Quick Links</h4>
          <ul className="space-y-5">
            {['Home', 'About', 'Products', 'Partners', 'Industries', 'Contact'].map((item) => (
              <li key={item}>
                <Link to={item === 'Home' ? '/' : `/${item.toLowerCase()}`} className="text-industrial-400 hover:text-accent text-sm font-bold transition-colors flex items-center gap-2 group">
                  <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  {item.toUpperCase()}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-industrial-100 font-black mb-8 text-xs uppercase tracking-[0.3em]">Products</h4>
          <ul className="space-y-5">
            {['Steel Pipes', 'Fittings', 'Flanges', 'Valves', 'Structural Steel'].map((item) => (
              <li key={item}>
                <Link to="/products" className="text-industrial-400 hover:text-accent text-sm font-bold transition-colors flex items-center gap-2 group">
                  <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  {item.toUpperCase()}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-industrial-100 font-black mb-8 text-xs uppercase tracking-[0.3em]">Contact Info</h4>
          <ul className="space-y-6">
            <li className="flex gap-4 text-industrial-400 text-sm font-medium">
              <MapPin size={20} className="text-accent shrink-0" />
              <span>P.O. Box 46757, Abu Dhabi, United Arab Emirates</span>
            </li>
            <li className="flex gap-4 text-industrial-400 text-sm font-medium">
              <Phone size={20} className="text-accent shrink-0" />
              <span>+971 2 672 7200</span>
            </li>
            <li className="flex gap-4 text-industrial-400 text-sm font-medium">
              <Mail size={20} className="text-accent shrink-0" />
              <span>sales@aadtra.com</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-10 border-t border-industrial-800 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-industrial-500 text-[10px] font-bold tracking-widest uppercase">
          © {new Date().getFullYear()} Atiq Al Dhaheri & Co. LLC (AADTRA). All rights reserved.
        </p>
        <div className="flex gap-8 text-[10px] font-bold tracking-widest uppercase text-industrial-500">
          <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-accent transition-colors">ISO Certification</a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/industries" element={<Industries />} />
            <Route path="/partners" element={<Partners />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        
        {/* WhatsApp Floating Button */}
        <a 
          href="https://wa.me/97126727200" 
          target="_blank" 
          rel="noopener noreferrer"
          className="fixed bottom-8 right-8 z-50 bg-green-600 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform active:scale-95"
        >
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        </a>
      </div>
    </Router>
  );
}
