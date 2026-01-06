const productCategories = [
  {
    title: 'Pomades & Styling',
    products: 'Layrite, Baxter of California, Uppercut Deluxe',
    types: 'Matte, shine, water-based, oil-based',
    range: 'Rp 150.000 - 350.000',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    image: 'https://images.unsplash.com/photo-1626808642875-0aa545482dfb?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Beard Care',
    products: 'Proraso, Honest Amish, The Gentry house brand',
    types: 'Beard oils, balms, brushes',
    range: 'Rp 100.000 - 250.000',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    image: 'https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Shaving',
    products: 'Proraso, Taylor of Old Bond Street, Merkur',
    types: 'Safety razors, brushes, shaving creams, after-shaves',
    range: 'Rp 75.000 - 500.000',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
    image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Hair Care',
    products: 'Shampoos, conditioners, tonics',
    types: 'Anti-dandruff, volumizing, strengthening',
    range: 'Rp 150.000 - 300.000',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=600&q=80',
  },
];

const Shop = () => {
  return (
    <section id="shop" className="py-24 dark-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-gentry-gold text-sm tracking-[0.3em] uppercase">Premium grooming products untuk home care</span>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-white mt-4 mb-6">
            The Gentry Shop
          </h2>
          <div className="w-24 h-0.5 bg-gentry-gold mx-auto" />
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {productCategories.map((category, index) => (
            <div
              key={index}
              className="group relative bg-gentry-charcoal border border-gray-700 hover:border-gentry-gold/50 transition-all duration-300 overflow-hidden hover-lift"
            >
              {/* Background Image */}
              <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="relative p-8">
                <div className="flex items-start gap-6">
                  {/* Icon */}
                  <div className="flex-shrink-0 w-16 h-16 bg-gentry-gold/10 border border-gentry-gold/30 flex items-center justify-center text-gentry-gold">
                    {category.icon}
                  </div>

                  {/* Text */}
                  <div className="flex-1">
                    <h3 className="font-heading text-2xl text-white mb-3">{category.title}</h3>

                    <div className="space-y-2 text-sm">
                      <p className="text-gray-400">
                        <span className="text-gray-500">Brands:</span> {category.products}
                      </p>
                      <p className="text-gray-400">
                        <span className="text-gray-500">Types:</span> {category.types}
                      </p>
                    </div>

                    {/* Price Range */}
                    <div className="mt-4 pt-4 border-t border-gray-700">
                      <span className="text-gentry-gold font-heading text-xl">{category.range}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Notes */}
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <div className="bg-gentry-charcoal border border-gray-700 p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-gentry-gold/10 flex items-center justify-center text-gentry-gold">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <p className="text-white font-semibold">Available at the shop</p>
              <p className="text-gray-400 text-sm">Online store coming soon</p>
            </div>
          </div>

          <div className="bg-gentry-charcoal border border-gray-700 p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-gentry-gold/10 flex items-center justify-center text-gentry-gold">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-white font-semibold">Not sure what to use?</p>
              <p className="text-gray-400 text-sm">Ask your barber for personalized recommendations</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Shop;
