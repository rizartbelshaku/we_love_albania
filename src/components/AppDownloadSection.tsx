import { motion } from 'motion/react';
import { Apple, Play, QrCode } from 'lucide-react';

export default function AppDownloadSection() {
  return (
    <section className="py-20 md:py-28 lg:py-32 bg-white px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-[#fafafc] rounded-3xl sm:rounded-[40px] md:rounded-[60px] overflow-hidden p-6 sm:p-12 md:p-24 flex flex-col md:flex-row items-center justify-between gap-10 md:gap-16 border border-slate-100">
          {/* Left Content */}
          <div className="flex-1 space-y-10">
            <div className="space-y-6">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-6xl font-display font-black text-slate-900 leading-tight tracking-tight"
              >
                Get the We Love<br />Albania app
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-xl text-slate-500 font-medium max-w-lg leading-relaxed"
              >
                Manage your bookings, get instant notifications and exclusive app-only deals on the go.
              </motion.p>
            </div>

            {/* Store Buttons */}
            <div className="flex flex-wrap gap-4">
              <button className="flex items-center space-x-3 bg-slate-950 text-white px-8 py-4 rounded-2xl hover:bg-slate-800 transition-all shadow-xl active:scale-95 group">
                <Apple className="w-6 h-6 fill-current" />
                <div className="text-left">
                  <div className="text-[10px] font-bold uppercase tracking-widest opacity-60">Download on the</div>
                  <div className="text-lg font-black leading-none">App Store</div>
                </div>
              </button>

              <button className="flex items-center space-x-3 bg-slate-950 text-white px-8 py-4 rounded-2xl hover:bg-slate-800 transition-all shadow-xl active:scale-95 group">
                <Play className="w-5 h-5 fill-current" />
                <div className="text-left">
                  <div className="text-[10px] font-bold uppercase tracking-widest opacity-60">Get it on</div>
                  <div className="text-lg font-black leading-none">Google Play</div>
                </div>
              </button>
            </div>

            {/* QR Section */}
            <div className="flex items-center space-x-6 pt-4">
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                <QrCode className="w-10 h-10 text-slate-900" />
              </div>
              <p className="text-slate-500 font-bold leading-tight">
                Scan to download<br />and start exploring
              </p>
            </div>
          </div>

          {/* Right Image Content */}
          <div className="flex-1 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="rounded-[40px] overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-700">
                <img 
                  src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1000&auto=format&fit=crop" 
                  alt="App interface preview"
                  className="w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Floating Deal Card */}
              <motion.div
                initial={{ opacity: 0, x: 20, y: 20 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="absolute -bottom-6 right-0 sm:-bottom-8 sm:-right-4 md:-bottom-10 md:-right-10 bg-white p-4 sm:p-6 rounded-2xl sm:rounded-[32px] shadow-2xl border border-slate-100 w-full max-w-[200px]"
              >
                <span className="inline-block bg-slate-950 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full mb-3">
                  New Deal
                </span>
                <p className="text-xl font-black text-slate-950 tracking-tight">
                  -25% in Rome
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
