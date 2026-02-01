import { ArrowRight, Coffee, Clock, Wifi } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroImage from '../assets/images/cafe-interior.png';
import coffeeImage from '../assets/images/cappuccino.png';
import sandwichImage from '../assets/images/sandwich.png';
import cakeImage from '../assets/images/chocolate-cake.png';

export default function Home() {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Cozy Cafe Interior" 
            className="w-full h-full object-cover filter brightness-50"
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-amber-50 mb-6 drop-shadow-lg">
            Welcome to Simple Café
          </h1>
          <p className="text-xl md:text-2xl text-amber-100 mb-8 max-w-2xl mx-auto font-light">
            Your cozy corner for great coffee, delicious food, and good vibes.
          </p>
          <Link 
            to="/menu" 
            className="inline-flex items-center px-8 py-3 border-2 border-amber-400 text-amber-400 text-lg font-semibold rounded-full hover:bg-amber-400 hover:text-stone-900 transition-all duration-300"
          >
            View Our Menu
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6 rounded-xl bg-amber-50 hover:shadow-md transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-stone-200 text-stone-700 mb-4">
                <Coffee className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-stone-800 mb-2">Premium Coffee</h3>
              <p className="text-stone-600">Ethically sourced beans roasted to perfection for the perfect cup every time.</p>
            </div>
            <div className="p-6 rounded-xl bg-amber-50 hover:shadow-md transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-stone-200 text-stone-700 mb-4">
                <Wifi className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-stone-800 mb-2">Free Wi-Fi</h3>
              <p className="text-stone-600">Perfect for students and remote workers. Stay connected while you sip.</p>
            </div>
            <div className="p-6 rounded-xl bg-amber-50 hover:shadow-md transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-stone-200 text-stone-700 mb-4">
                <Clock className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-stone-800 mb-2">Open Daily</h3>
              <p className="text-stone-600">Early bird or night owl? We're here for you from morning till evening.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Items Section */}
      <section className="py-20 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-800 mb-4">Customer Favorites</h2>
            <p className="text-stone-600 max-w-2xl mx-auto">Discover the tastes that keep our customers coming back for more.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Item 1 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="h-64 overflow-hidden">
                <img 
                  src={coffeeImage} 
                  alt="Cappuccino" 
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-xl font-bold text-stone-800">Classic Cappuccino</h3>
                  <span className="text-amber-600 font-bold">$4.50</span>
                </div>
                <p className="text-stone-600 mb-4">Rich espresso with steamed milk and a thick layer of foam.</p>
                <Link to="/menu" className="text-stone-800 font-semibold hover:text-amber-600 inline-flex items-center">
                  Order Now <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Item 2 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="h-64 overflow-hidden">
                <img 
                  src={sandwichImage} 
                  alt="Club Sandwich" 
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-xl font-bold text-stone-800">Fresh Club Sandwich</h3>
                  <span className="text-amber-600 font-bold">$8.95</span>
                </div>
                <p className="text-stone-600 mb-4">Layers of fresh veggies, cheese, and premium ham on toasted bread.</p>
                <Link to="/menu" className="text-stone-800 font-semibold hover:text-amber-600 inline-flex items-center">
                  Order Now <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Item 3 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="h-64 overflow-hidden">
                <img 
                  src={cakeImage} 
                  alt="Chocolate Cake" 
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-xl font-bold text-stone-800">Decadent Chocolate Cake</h3>
                  <span className="text-amber-600 font-bold">$5.50</span>
                </div>
                <p className="text-stone-600 mb-4">Rich, moist chocolate cake topped with creamy ganache.</p>
                <Link to="/menu" className="text-stone-800 font-semibold hover:text-amber-600 inline-flex items-center">
                  Order Now <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
