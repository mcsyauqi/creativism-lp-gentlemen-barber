const services = [
  {
    name: 'The Gentry Cut',
    description: 'Signature haircut experience dengan consultation, cut, wash, style, dan finishing products',
    duration: '45 menit',
    includes: 'Consultation, precision cut, wash, hot towel, styling',
    price: 'Rp 200.000',
    image: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=800&q=80',
    featured: false,
  },
  {
    name: 'Executive Cut',
    description: 'Quick precision cut untuk busy executives yang tahu apa yang mereka mau',
    duration: '30 menit',
    includes: 'Cut dan styling, minimal consultation',
    price: 'Rp 150.000',
    image: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=800&q=80',
    featured: false,
  },
  {
    name: 'Hot Towel Shave',
    description: 'The ultimate classic shave experience. Hot towels, pre-shave oil, straight razor, cold towel finish.',
    duration: '30 menit',
    includes: 'Hot towel prep, pre-shave oil, straight razor shave, after-shave balm',
    price: 'Rp 175.000',
    note: 'Add to any haircut for Rp 125.000',
    image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=800&q=80',
    featured: false,
  },
  {
    name: 'Beard Grooming',
    description: 'Untuk gentlemen yang rock the beard. Shape, trim, dan condition.',
    duration: '20 menit',
    includes: 'Beard trim, shape, beard oil treatment',
    price: 'Rp 100.000',
    image: 'https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=800&q=80',
    featured: false,
  },
  {
    name: 'The Full Gentry',
    description: "The complete gentleman's grooming ritual",
    duration: '90 menit',
    includes: 'The Gentry Cut + Hot Towel Shave + Beard Grooming + Scalp Massage',
    price: 'Rp 400.000',
    savings: 'Save Rp 75.000',
    bestFor: 'Special occasions atau monthly ritual',
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=80',
    featured: true,
    badge: 'Signature Package',
  },
  {
    name: 'Kids Cut',
    description: 'Untuk junior gentlemen (under 12)',
    duration: '20 menit',
    includes: 'Kid-friendly haircut experience',
    price: 'Rp 100.000',
    note: 'Weekdays only, by appointment',
    image: 'https://images.unsplash.com/photo-1534297635766-a262cdcb8ee4?auto=format&fit=crop&w=800&q=80',
    featured: false,
  },
];

const addOns = [
  { name: 'Hair wash', price: 'Rp 30.000' },
  { name: 'Scalp massage (10 min)', price: 'Rp 50.000' },
  { name: 'Hair treatment', price: 'Rp 75.000' },
  { name: 'Gray blending', price: 'Rp 50.000' },
];

const Services = () => {
  return (
    <section id="services" className="py-24 dark-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-gentry-gold text-sm tracking-[0.3em] uppercase">From quick touch-ups to full grooming experiences</span>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-white mt-4 mb-6">
            Services
          </h2>
          <div className="w-24 h-0.5 bg-gentry-gold mx-auto" />
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group relative bg-gentry-charcoal border transition-all duration-300 hover-lift overflow-hidden ${
                service.featured
                  ? 'border-gentry-gold md:col-span-2 lg:col-span-1'
                  : 'border-gray-700 hover:border-gentry-gold/50'
              }`}
            >
              {/* Badge */}
              {service.badge && (
                <div className="absolute top-4 right-4 z-10 bg-gentry-gold text-gentry-black px-3 py-1 text-xs font-bold tracking-wider uppercase">
                  {service.badge}
                </div>
              )}

              {/* Image */}
              <div className="h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-heading text-2xl text-white mb-2">{service.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{service.description}</p>

                {/* Details */}
                <div className="space-y-2 text-sm mb-4">
                  <div className="flex items-center gap-2 text-gray-500">
                    <svg className="w-4 h-4 text-gentry-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {service.duration}
                  </div>
                  <div className="flex items-start gap-2 text-gray-500">
                    <svg className="w-4 h-4 text-gentry-gold flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{service.includes}</span>
                  </div>
                </div>

                {/* Price */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-700">
                  <div>
                    <span className="font-heading text-2xl text-gentry-gold">{service.price}</span>
                    {service.savings && (
                      <span className="ml-2 text-green-500 text-sm">{service.savings}</span>
                    )}
                  </div>
                  <a
                    href="#booking"
                    className="text-gentry-gold text-sm font-semibold tracking-wider uppercase hover:text-white transition-colors"
                  >
                    Book
                  </a>
                </div>

                {/* Note */}
                {service.note && (
                  <p className="mt-3 text-xs text-gray-500 italic">{service.note}</p>
                )}

                {/* Best For */}
                {service.bestFor && (
                  <p className="mt-3 text-xs text-gentry-gold">Best for: {service.bestFor}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Add-ons */}
        <div className="mt-16 bg-gentry-charcoal border border-gray-700 p-8">
          <h3 className="font-heading text-2xl text-white mb-6 text-center">Add-Ons</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {addOns.map((addon, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-gentry-black/50 border border-gray-700"
              >
                <span className="text-gray-300">{addon.name}</span>
                <span className="text-gentry-gold font-semibold">{addon.price}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
