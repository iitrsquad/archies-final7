import Link from 'next/link';

export const metadata = {
  title: 'Student Offers & Discounts - Archies Restro',
  description: 'Exclusive discounts and budget combos for IIT Roorkee students. Up to 25% off with valid student ID.',
  keywords: [
    'student discount Roorkee',
    'IIT Roorkee restaurant offers',
    'Archies Restro student deals',
  ],
  openGraph: {
    title: 'Student Offers - Archies Restro',
    description: 'Exclusive discounts for IIT Roorkee students. Up to 25% off!',
    type: 'website',
  },
};

const offers = [
  {
    title: 'Student Nights',
    description: 'Every Tuesday & Thursday',
    discount: '20% OFF',
    details: 'On all food items with valid IIT Roorkee student ID',
    icon: '🎓',
    gradient: 'from-blue-600 to-purple-600',
  },
  {
    title: 'Group Discount',
    description: 'Groups of 4 or more students',
    discount: '15% OFF',
    details: 'On total bill (food + drinks)',
    icon: '👥',
    gradient: 'from-green-600 to-teal-600',
  },
  {
    title: 'Birthday Special',
    description: 'For IIT Roorkee students',
    discount: 'Free Dessert',
    details: 'Complimentary birthday cake with ID proof',
    icon: '🎂',
    gradient: 'from-pink-600 to-red-600',
  },
  {
    title: 'Late Night Munchies',
    description: 'After 10 PM',
    discount: '25% OFF',
    details: 'On snacks and appetizers',
    icon: '🌙',
    gradient: 'from-indigo-600 to-purple-600',
  },
];

const budgetCombos = [
  {
    name: 'Student Combo 1',
    items: 'Pizza + 2 Mocktails',
    price: 450,
    originalPrice: 550,
    savings: 100,
    icon: '🍕',
  },
  {
    name: 'Student Combo 2',
    items: 'Pasta + Garlic Bread + Soft Drink',
    price: 380,
    originalPrice: 480,
    savings: 100,
    icon: '🍝',
  },
  {
    name: 'Group Combo',
    items: '2 Pizzas + 4 Drinks + Fries',
    price: 850,
    originalPrice: 1050,
    savings: 200,
    icon: '🍟',
  },
  {
    name: 'Study Session Pack',
    items: 'Coffee + Sandwich + Fries',
    price: 280,
    originalPrice: 350,
    savings: 70,
    icon: '☕',
  },
];

const benefits = [
  {
    icon: '💳',
    title: 'Valid Student ID Required',
    description: 'Must present IIT Roorkee student ID card',
  },
  {
    icon: '📅',
    title: 'Valid All Week',
    description: 'Most offers available 7 days a week',
  },
  {
    icon: '👫',
    title: 'Bring Your Friends',
    description: 'Group discounts for parties of 4+',
  },
  {
    icon: '🎉',
    title: 'Special Events',
    description: 'Extra perks during exam weeks',
  },
];

export default function StudentOffersPage() {
  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-block bg-primary/10 border border-primary/30 rounded-full px-4 py-2 mb-4">
            <span className="text-primary font-semibold text-sm">🎓 IIT ROORKEE EXCLUSIVE</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="text-primary">Student</span> Offers
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Exclusive deals for IIT Roorkee students. Show your ID and enjoy amazing discounts!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {offers.map((offer, index) => (
            <div key={index} className="relative group">
              <div
                className={`bg-gradient-to-br ${offer.gradient} p-6 rounded-xl text-center hover:scale-105 transition-transform cursor-pointer shadow-lg hover:shadow-xl`}
              >
                <div className="text-6xl mb-4">{offer.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-white">{offer.title}</h3>
                <p className="text-sm text-white/80 mb-3">{offer.description}</p>
                <div className="text-4xl font-bold text-white mb-3">{offer.discount}</div>
                <p className="text-xs text-white/70">{offer.details}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold mb-3">
              Budget-Friendly <span className="text-primary">Combos</span>
            </h2>
            <p className="text-gray-400">Perfect for students on a budget</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
            {budgetCombos.map((combo, index) => (
              <div
                key={index}
                className="bg-dark-card border border-gray-800 rounded-xl p-6 hover:border-primary transition-all hover:shadow-lg hover:shadow-primary/20 group"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-4xl">{combo.icon}</span>
                      <h3 className="text-xl font-bold text-white group-hover:text-primary transition">
                        {combo.name}
                      </h3>
                    </div>
                    <p className="text-gray-400 mb-3">{combo.items}</p>
                    <div className="inline-block bg-green-900/30 border border-green-600/50 rounded-full px-3 py-1">
                      <span className="text-green-400 text-sm font-semibold">Save ₹{combo.savings}</span>
                    </div>
                  </div>
                  <div className="text-right ml-4">
                    <div className="text-3xl font-bold text-primary">₹{combo.price}</div>
                    <div className="text-sm text-gray-500 line-through">₹{combo.originalPrice}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold mb-3">
              Why Students Love <span className="text-primary">Archies Restro</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-dark-card border border-gray-800 rounded-xl p-6 text-center hover:border-primary transition-all"
              >
                <div className="text-5xl mb-4">{benefit.icon}</div>
                <h3 className="text-lg font-bold mb-2 text-white">{benefit.title}</h3>
                <p className="text-sm text-gray-400">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-dark-lighter border border-gray-800 rounded-xl p-8 max-w-4xl mx-auto mb-12">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <span>📋</span> Terms & Conditions
          </h3>
          <ul className="space-y-3 text-gray-400">
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Valid IIT Roorkee student ID card must be presented at the time of ordering</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Offers cannot be combined with other promotions or discounts</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Prior booking recommended during peak hours and weekends</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Management reserves the right to verify student status and limit quantities</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>All offers are valid for dine-in only (not applicable on takeaway)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Group discounts require all members to present valid student IDs</span>
            </li>
          </ul>
        </div>

        <div className="bg-gradient-to-r from-primary/10 to-purple-600/10 border border-primary/20 rounded-xl p-8 md:p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Save Big? 🎉</h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Book your table now and don&apos;t forget to bring your student ID to unlock these amazing offers!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/book"
              className="bg-gradient-to-r from-primary to-orange-400 text-white px-10 py-4 rounded-full font-bold text-lg hover:from-orange-500 hover:to-orange-300 transition-all hover:scale-105 shadow-lg"
            >
              Book Your Table Now
            </Link>
            <Link
              href="/menu"
              className="bg-transparent border-2 border-primary text-primary px-10 py-4 rounded-full font-bold text-lg hover:bg-primary hover:text-dark transition-all hover:scale-105"
            >
              View Full Menu
            </Link>
          </div>
          <p className="text-sm text-gray-500 mt-6">
            💡 Pro Tip: Book during Student Nights (Tue/Thu) for maximum savings!
          </p>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">500+</div>
            <div className="text-sm text-gray-400">Happy Students</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">25%</div>
            <div className="text-sm text-gray-400">Max Discount</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">₹280</div>
            <div className="text-sm text-gray-400">Starting Price</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">7 Days</div>
            <div className="text-sm text-gray-400">Valid All Week</div>
          </div>
        </div>
      </div>
    </div>
  );
}
