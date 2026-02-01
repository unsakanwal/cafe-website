import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Coffee, Instagram, Facebook, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Menu', path: '/menu' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col font-sans text-stone-800 bg-amber-50">
      {/* Navigation */}
      <nav className="bg-stone-900 text-amber-50 sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <Link to="/" className="flex items-center space-x-2">
              <Coffee className="h-8 w-8 text-amber-400" />
              <span className="font-serif text-2xl font-bold tracking-wider">Simple Café</span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`transition-colors duration-200 hover:text-amber-400 ${
                    isActive(link.path) ? 'text-amber-400 font-semibold' : 'text-amber-100'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-amber-100 hover:text-amber-400 focus:outline-none"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-stone-800">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block px-3 py-2 rounded-md text-base font-medium ${
                    isActive(link.path)
                      ? 'bg-stone-900 text-amber-400'
                      : 'text-amber-100 hover:bg-stone-700 hover:text-amber-400'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-stone-900 text-amber-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-serif font-bold text-amber-400 mb-4">Simple Café</h3>
              <p className="text-stone-400 mb-4">
                Serving the best coffee and comfort food in town since 2024.
                Come for the coffee, stay for the vibes.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-stone-400 hover:text-amber-400 transition-colors">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="#" className="text-stone-400 hover:text-amber-400 transition-colors">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="#" className="text-stone-400 hover:text-amber-400 transition-colors">
                  <Twitter className="h-5 w-5" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-amber-50 mb-4">Contact Us</h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-3 text-stone-400">
                  <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                  <span>123 Coffee Street<br />Brewtown, BT 12345</span>
                </div>
                <div className="flex items-center space-x-3 text-stone-400">
                  <Phone className="h-5 w-5 flex-shrink-0" />
                  <span>(555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3 text-stone-400">
                  <Mail className="h-5 w-5 flex-shrink-0" />
                  <span>hello@simplecafe.com</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-amber-50 mb-4">Opening Hours</h3>
              <ul className="space-y-2 text-stone-400">
                <li className="flex justify-between">
                  <span>Mon - Fri</span>
                  <span>7:00 AM - 8:00 PM</span>
                </li>
                <li className="flex justify-between">
                  <span>Saturday</span>
                  <span>8:00 AM - 9:00 PM</span>
                </li>
                <li className="flex justify-between">
                  <span>Sunday</span>
                  <span>8:00 AM - 6:00 PM</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-stone-800 mt-12 pt-8 text-center text-stone-500 text-sm">
            © {new Date().getFullYear()} Simple Café. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
