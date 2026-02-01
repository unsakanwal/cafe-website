import ownerImage from '../assets/images/cafe-owner.png';

export default function About() {
  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="bg-stone-900 text-amber-50 py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Our Story</h1>
        <p className="text-xl text-stone-300 max-w-2xl mx-auto px-4">
          More than just a café, we're a community.
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="w-full md:w-1/2">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
              <img 
                src={ownerImage} 
                alt="Cafe Owner" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            </div>
          </div>
          
          <div className="w-full md:w-1/2 space-y-6">
            <h2 className="text-3xl font-serif font-bold text-stone-800">A Passion for Quality</h2>
            <p className="text-lg text-stone-600 leading-relaxed">
              Simple Café began with a simple idea: to create a space where people could slow down and enjoy the little things in life. 
              Founded in 2024, we set out to serve not just coffee, but an experience.
            </p>
            <p className="text-lg text-stone-600 leading-relaxed">
              We believe in sourcing our ingredients locally whenever possible, supporting our community, and treating every customer like family. 
              Whether you're here to work, study, or catch up with an old friend, we want you to feel at home.
            </p>
            
            <div className="pt-6 grid grid-cols-2 gap-6">
              <div className="border-l-4 border-amber-400 pl-4">
                <h4 className="font-bold text-stone-800 text-lg">Community</h4>
                <p className="text-stone-600">A place for everyone to connect.</p>
              </div>
              <div className="border-l-4 border-amber-400 pl-4">
                <h4 className="font-bold text-stone-800 text-lg">Quality</h4>
                <p className="text-stone-600">Only the best ingredients.</p>
              </div>
              <div className="border-l-4 border-amber-400 pl-4">
                <h4 className="font-bold text-stone-800 text-lg">Sustainability</h4>
                <p className="text-stone-600">Eco-friendly practices.</p>
              </div>
              <div className="border-l-4 border-amber-400 pl-4">
                <h4 className="font-bold text-stone-800 text-lg">Passion</h4>
                <p className="text-stone-600">Made with love, served with a smile.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
