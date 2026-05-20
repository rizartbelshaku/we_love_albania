import { Palmtree, Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const themeAccent = `var(--theme-accent, #2563eb)`;
  const themeBg = `var(--theme-footer-bg, #0f172a)`;

  return (
    <footer 
      style={{ backgroundColor: themeBg }} 
      className="text-slate-300 pt-16 pb-[max(2rem,env(safe-area-inset-bottom))] transition-colors duration-700" 
      id="footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 text-white mb-6">
              <Palmtree className="w-8 h-8" style={{ color: themeAccent }} />
              <span className="text-xl font-bold tracking-tight">WE LOVE ALBANIA</span>
            </Link>
            <p className="text-sm leading-relaxed mb-6">
              Discover the hidden gem of the Mediterranean. From sun-drenched beaches to majestic mountains and ancient history.
            </p>
            <div className="flex space-x-4">
              <a href="#" style={{ color: themeAccent }} className="hover:opacity-70 transition-opacity"><Instagram className="w-5 h-5" /></a>
              <a href="#" style={{ color: themeAccent }} className="hover:opacity-70 transition-opacity"><Facebook className="w-5 h-5" /></a>
              <a href="#" style={{ color: themeAccent }} className="hover:opacity-70 transition-opacity"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><a href="#cities" className="hover:text-white transition-colors">Top Cities</a></li>
              <li><a href="#attractions" className="hover:text-white transition-colors">Attractions</a></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Contact</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 min-w-[20px]" style={{ color: themeAccent }} />
                <span>Skanderbeg Square, Tirana, Albania</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5" style={{ color: themeAccent }} />
                <span>+355 4 222 2222</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5" style={{ color: themeAccent }} />
                <span>visit@welovealbania.al</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Journal</h4>
            <p className="text-sm mb-4">Subscribe to our newsletter for travel tips and hidden gems.</p>
            <form className="flex flex-col space-y-2">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-slate-800 border-none rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500"
              />
              <button 
                style={{ backgroundColor: themeAccent }}
                className="text-white rounded-lg px-4 py-2 text-sm font-semibold hover:opacity-90 transition-all active:scale-95 shadow-md"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:row items-center justify-between space-y-4 md:space-y-0 text-xs">
          <p>&copy; {new Date().getFullYear()} We Love Albania. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
