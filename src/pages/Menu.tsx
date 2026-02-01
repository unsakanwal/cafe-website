import { useState } from 'react';

const MENU_ITEMS = [
  {
    category: 'Breakfast',
    items: [
      { name: 'Avocado Toast', description: 'Sourdough bread, smashed avocado, poached egg, chili flakes', price: '$8.50' },
      { name: 'Classic Pancakes', description: 'Stack of 3 fluffy pancakes with maple syrup and berries', price: '$7.95' },
      { name: 'Breakfast Burrito', description: 'Scrambled eggs, cheese, beans, salsa, wrapped in a tortilla', price: '$9.00' },
      { name: 'Granola Bowl', description: 'House-made granola, greek yogurt, honey, seasonal fruit', price: '$6.50' },
    ]
  },
  {
    category: 'Lunch',
    items: [
      { name: 'Club Sandwich', description: 'Turkey, bacon, lettuce, tomato, mayo on toasted bread', price: '$10.50' },
      { name: 'Caesar Salad', description: 'Romaine lettuce, parmesan, croutons, creamy caesar dressing', price: '$9.00' },
      { name: 'Grilled Cheese', description: 'Cheddar, swiss, and provolone on sourdough with tomato soup', price: '$8.95' },
      { name: 'Veggie Wrap', description: 'Hummus, cucumber, peppers, spinach, feta cheese', price: '$8.50' },
    ]
  },
  {
    category: 'Drinks',
    items: [
      { name: 'Cappuccino', description: 'Espresso, steamed milk, foam', price: '$4.50' },
      { name: 'Latte', description: 'Espresso, steamed milk', price: '$4.50' },
      { name: 'Iced Coffee', description: 'Cold brew served over ice', price: '$3.95' },
      { name: 'Herbal Tea', description: 'Selection of organic teas', price: '$3.00' },
      { name: 'Fresh Smoothie', description: 'Strawberry, banana, yogurt, honey', price: '$5.95' },
    ]
  },
  {
    category: 'Desserts',
    items: [
      { name: 'Chocolate Cake', description: 'Rich chocolate layer cake', price: '$5.50' },
      { name: 'Cheesecake', description: 'New York style with berry compote', price: '$5.95' },
      { name: 'Croissant', description: 'Buttery, flaky pastry', price: '$3.50' },
      { name: 'Muffin', description: 'Blueberry or Chocolate Chip', price: '$3.00' },
    ]
  }
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('Breakfast');

  return (
    <div className="animate-fade-in bg-stone-50 min-h-screen pb-20">
      {/* Header */}
      <div className="bg-stone-900 text-amber-50 py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Our Menu</h1>
        <p className="text-xl text-stone-300 max-w-2xl mx-auto px-4">
          Freshly prepared with love and the finest ingredients.
        </p>
      </div>

      {/* Category Navigation */}
      <div className="sticky top-20 z-40 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto py-4 space-x-4 md:justify-center no-scrollbar">
            {MENU_ITEMS.map((section) => (
              <button
                key={section.category}
                onClick={() => setActiveCategory(section.category)}
                className={`px-6 py-2 rounded-full text-sm md:text-base font-medium whitespace-nowrap transition-all duration-200 ${
                  activeCategory === section.category
                    ? 'bg-amber-400 text-stone-900 shadow-md transform scale-105'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {section.category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {MENU_ITEMS.map((section) => (
          <div 
            key={section.category} 
            className={`${activeCategory === section.category ? 'block' : 'hidden'} animate-slide-up`}
          >
            <h2 className="text-3xl font-serif font-bold text-stone-800 mb-8 border-b-2 border-amber-200 pb-2 inline-block">
              {section.category}
            </h2>
            <div className="grid gap-6">
              {section.items.map((item, index) => (
                <div 
                  key={index} 
                  className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-stone-100 flex justify-between items-start"
                >
                  <div>
                    <h3 className="text-xl font-bold text-stone-800 mb-1">{item.name}</h3>
                    <p className="text-stone-500 text-sm md:text-base">{item.description}</p>
                  </div>
                  <span className="text-amber-600 font-bold text-lg ml-4">{item.price}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
