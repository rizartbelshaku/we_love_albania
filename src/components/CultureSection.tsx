import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

export default function CultureSection() {
  return (
    <section className="py-32 bg-[#fafaf9] px-4">
      <div className="max-w-7xl mx-auto">
        <div className="relative bg-slate-950 rounded-3xl sm:rounded-[40px] md:rounded-[60px] overflow-hidden p-6 sm:p-12 md:p-24 text-center border border-slate-900 shadow-2xl">
          {/* Background Decorative Patterns */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-[100px] translate-x-1/3 translate-y-1/3" />
          
          <div className="relative z-10 flex flex-col items-center">
            {/* Top Icon */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-10 p-5 bg-white/5 rounded-2xl backdrop-blur-md ring-1 ring-white/10"
            >
              <Heart className="w-8 h-8 text-white fill-white/10" strokeWidth={1.5} />
            </motion.div>

            {/* Content */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-6xl font-display font-black italic text-white mb-10 tracking-tight leading-tight"
            >
              Where Tradition Meets Hospitality
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-slate-400 italic font-medium max-w-2xl mb-14 leading-relaxed"
            >
              "Albania is more than just a destination; it's an experience of deep-rooted traditions and the warmest hospitality you'll ever encounter."
            </motion.p>

            {/* Button Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4"
            >
              <button 
                style={{ backgroundColor: 'var(--theme-accent, #2563eb)' }}
                className="text-white px-10 py-4 rounded-2xl font-black text-lg hover:opacity-90 transition-all shadow-2xl active:scale-95"
              >
                Learn More About Our Culture
              </button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-12 text-slate-500 text-sm italic font-medium"
            >
              Explore the heart of the Balkans.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
