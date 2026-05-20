import { motion } from 'motion/react';
import { Laptop, Shuffle, Globe, CheckCircle2 } from 'lucide-react';

const SOLUTIONS = [
  {
    title: 'Management PMS',
    description: 'More free time with automated booking management. Your reception always in your pocket and wherever you are.',
    icon: <Laptop className="w-6 h-6 text-blue-600" />,
    image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: ['Automated Bookings', 'Mobile Access', 'All-in-one Dashboard']
  },
  {
    title: 'Channel Manager',
    description: 'Update availability and prices with a simple click in real time, avoid overbooking and increase turnover.',
    icon: <Shuffle className="w-6 h-6 text-blue-600" />,
    image: 'https://images.pexels.com/photos/669619/pexels-photo-669619.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: ['Real-time Sync', 'Price Automation', 'Inventory Control']
  },
  {
    title: 'Booking Engine',
    description: 'The direct booking solution that integrates into your website. Eliminate the costs of online agencies and connect directly.',
    icon: <Globe className="w-6 h-6 text-blue-600" />,
    image: 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: ['Direct Integration', 'Commission Free', 'Secure Payments']
  }
];

export default function BusinessManagement() {
  return (
    <section className="py-20 md:py-28 lg:py-32 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-black text-slate-900 tracking-tight"
          >
            Do you want to get the most out of your facility?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-8 text-lg text-slate-500 font-medium leading-relaxed"
          >
            Try the Holisense technologies in the hospitality industry. Our applications are simple, fast, secure, and ready to use from any device.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 lg:gap-16">
          {SOLUTIONS.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col hover:shadow-xl transition-all duration-300"
            >
              <div className="p-1.5">
                <div className="relative aspect-video rounded-xl overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-slate-900/10" />
                </div>
              </div>

              <div className="p-6 sm:p-8 md:p-10 flex flex-col flex-grow">
                <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                    {item.title}
                  </h3>
                  <div className="p-3 bg-blue-50 rounded-xl shrink-0 self-start sm:self-auto">
                    {item.icon}
                  </div>
                </div>
                
                <p className="text-slate-600 mb-8 sm:mb-10 text-base sm:text-lg font-medium leading-relaxed">
                  {item.description}
                </p>

                <div className="mt-auto space-y-4 pt-8 border-t border-slate-100">
                  {item.features.map((feature) => (
                    <div key={feature} className="flex items-center text-sm font-bold text-slate-800">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3" />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
