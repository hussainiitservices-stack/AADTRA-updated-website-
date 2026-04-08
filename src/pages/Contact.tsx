import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Send, MessageSquare, Clock, Globe } from 'lucide-react';
import { useState, FormEvent } from 'react';

const Contact = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // In a real app, this would send the data to a backend
    console.log('Form submitted:', formState);
  };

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
              <h2 className="text-accent text-xs font-black tracking-[0.4em] uppercase">Get In Touch</h2>
            </div>
            <h1 className="text-6xl md:text-8xl font-display font-extrabold text-industrial-100 leading-[0.9] tracking-tighter mb-10">
              LET'S BUILD YOUR <br />
              <span className="text-accent">INFRASTRUCTURE</span>
            </h1>
            <p className="text-industrial-400 text-xl leading-relaxed font-medium">
              Contact our technical sales team in Abu Dhabi for inquiries, product specifications, or project consultations.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1 space-y-6"
          >
            <div className="p-10 bg-industrial-900 border border-industrial-800 rounded-sm relative overflow-hidden shadow-sm">
              <div className="absolute top-0 left-0 w-full h-full opacity-[0.02] pointer-events-none steel-texture"></div>
              <h3 className="text-2xl font-display font-extrabold text-industrial-100 mb-10 tracking-tight">Contact Details</h3>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-14 h-14 rounded-sm bg-accent/10 flex items-center justify-center text-accent shrink-0">
                    <MapPin size={28} />
                  </div>
                  <div>
                    <h4 className="text-industrial-100 font-black text-xs tracking-widest uppercase mb-2">Headquarters</h4>
                    <p className="text-industrial-500 text-sm leading-relaxed font-medium">
                      P.O. Box 46757, Abu Dhabi,<br /> United Arab Emirates
                    </p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-14 h-14 rounded-sm bg-accent/10 flex items-center justify-center text-accent shrink-0">
                    <Phone size={28} />
                  </div>
                  <div>
                    <h4 className="text-industrial-100 font-black text-xs tracking-widest uppercase mb-2">Phone</h4>
                    <p className="text-industrial-500 text-sm font-medium">
                      +971 2 672 7200
                    </p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-14 h-14 rounded-sm bg-accent/10 flex items-center justify-center text-accent shrink-0">
                    <Mail size={28} />
                  </div>
                  <div>
                    <h4 className="text-industrial-100 font-black text-xs tracking-widest uppercase mb-2">Email</h4>
                    <p className="text-industrial-500 text-sm font-medium">
                      sales@aadtra.com
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-10 bg-industrial-900 border border-industrial-800 rounded-sm shadow-sm">
              <h3 className="text-xl font-display font-extrabold text-industrial-100 mb-8 tracking-tight">Business Hours</h3>
              <div className="space-y-5">
                <div className="flex justify-between text-xs font-bold tracking-widest">
                  <span className="text-industrial-500 uppercase">Mon - Fri:</span>
                  <span className="text-industrial-100">8:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between text-xs font-bold tracking-widest">
                  <span className="text-industrial-500 uppercase">Saturday:</span>
                  <span className="text-industrial-100">9:00 AM - 1:00 PM</span>
                </div>
                <div className="flex justify-between text-xs font-bold tracking-widest">
                  <span className="text-industrial-500 uppercase">Sunday:</span>
                  <span className="text-accent">CLOSED</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="p-12 bg-white border border-industrial-800 rounded-sm relative overflow-hidden shadow-xl">
              <div className="absolute top-0 left-0 w-full h-full opacity-[0.02] pointer-events-none steel-texture"></div>
              <h3 className="text-3xl font-display font-extrabold text-industrial-100 mb-10 tracking-tight">Request a Technical Quote</h3>
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-industrial-500 uppercase tracking-[0.2em]">Full Name</label>
                  <input 
                    type="text" 
                    required
                    className="w-full bg-industrial-900 border border-industrial-800 rounded-sm px-5 py-4 text-industrial-100 focus:border-accent outline-none transition-colors font-medium"
                    placeholder="John Doe"
                    value={formState.name}
                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-industrial-500 uppercase tracking-[0.2em]">Email Address</label>
                  <input 
                    type="email" 
                    required
                    className="w-full bg-industrial-900 border border-industrial-800 rounded-sm px-5 py-4 text-industrial-100 focus:border-accent outline-none transition-colors font-medium"
                    placeholder="john@company.com"
                    value={formState.email}
                    onChange={(e) => setFormState({...formState, email: e.target.value})}
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-industrial-500 uppercase tracking-[0.2em]">Company Name</label>
                  <input 
                    type="text" 
                    required
                    className="w-full bg-industrial-900 border border-industrial-800 rounded-sm px-5 py-4 text-industrial-100 focus:border-accent outline-none transition-colors font-medium"
                    placeholder="Industrial Corp"
                    value={formState.company}
                    onChange={(e) => setFormState({...formState, company: e.target.value})}
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-industrial-500 uppercase tracking-[0.2em]">Subject</label>
                  <select 
                    className="w-full bg-industrial-900 border border-industrial-800 rounded-sm px-5 py-4 text-industrial-100 focus:border-accent outline-none transition-colors font-medium"
                    value={formState.subject}
                    onChange={(e) => setFormState({...formState, subject: e.target.value})}
                  >
                    <option value="">Select an option</option>
                    <option value="Quote Request">Quote Request</option>
                    <option value="Technical Inquiry">Technical Inquiry</option>
                    <option value="Partnership">Partnership</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="space-y-3 md:col-span-2">
                  <label className="text-[10px] font-black text-industrial-500 uppercase tracking-[0.2em]">Message / Requirements</label>
                  <textarea 
                    required
                    rows={6}
                    className="w-full bg-industrial-900 border border-industrial-800 rounded-sm px-5 py-4 text-industrial-100 focus:border-accent outline-none transition-colors resize-none font-medium"
                    placeholder="Please provide details about your project requirements..."
                    value={formState.message}
                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                  ></textarea>
                </div>
                <div className="md:col-span-2">
                  <button 
                    type="submit"
                    className="w-full bg-accent hover:bg-accent-dark text-white font-black text-xs tracking-[0.3em] py-5 rounded-sm transition-all flex items-center justify-center gap-3 accent-glow group"
                  >
                    SEND INQUIRY <Send size={18} className="group-hover:translate-x-2 transition-transform" />
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Map Section Placeholder */}
      <section className="px-6 mt-24">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto h-[400px] bg-industrial-900 border border-industrial-800 rounded-sm overflow-hidden relative shadow-sm"
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <MapPin size={48} className="text-accent mx-auto mb-4" />
              <h4 className="text-xl font-display font-extrabold text-industrial-100 mb-2 tracking-tight">ABU DHABI, UAE</h4>
              <p className="text-industrial-500 font-medium">Mussafah Industrial Area, Sector M-13</p>
            </div>
          </div>
          <div className="absolute inset-0 bg-accent/5 pointer-events-none"></div>
        </motion.div>
      </section>
    </div>
  );
};

export default Contact;
