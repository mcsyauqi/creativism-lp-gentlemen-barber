const membershipTiers = [
  {
    name: 'Silver Member',
    price: 'Rp 500.000',
    period: '/bulan',
    benefits: [
      '2x The Gentry Cut per bulan',
      'Priority booking',
      '10% off products',
      'Complimentary drinks',
    ],
    value: 'Save Rp 100.000 vs regular',
    featured: false,
  },
  {
    name: 'Gold Member',
    price: 'Rp 900.000',
    period: '/bulan',
    benefits: [
      '2x The Full Gentry package per bulan',
      'Priority booking (same day available)',
      '15% off products',
      '1 guest pass per month',
      'Exclusive member events',
    ],
    value: 'Save Rp 300.000 vs regular',
    featured: true,
    badge: 'Most Popular',
  },
  {
    name: 'Platinum Member',
    price: 'Rp 1.500.000',
    period: '/bulan',
    benefits: [
      'Unlimited cuts dan shaves',
      'Dedicated preferred barber',
      '20% off products',
      'Private after-hours booking available',
      'Annual grooming kit gift',
    ],
    bestFor: 'Frequent visitors who want the best',
    featured: false,
  },
];

const Membership = () => {
  return (
    <section id="membership" className="py-24 bg-gentry-stone">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-gentry-gold text-sm tracking-[0.3em] uppercase">Membership untuk gentlemen yang regular</span>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-gentry-black mt-4 mb-6">
            The Gentry Club
          </h2>
          <div className="w-24 h-0.5 bg-gentry-gold mx-auto" />
        </div>

        {/* Membership Tiers */}
        <div className="grid md:grid-cols-3 gap-8">
          {membershipTiers.map((tier, index) => (
            <div
              key={index}
              className={`relative bg-white border transition-all duration-300 hover-lift ${
                tier.featured
                  ? 'border-gentry-gold shadow-lg shadow-gentry-gold/10 scale-105 z-10'
                  : 'border-gray-200 hover:border-gentry-gold/50'
              }`}
            >
              {/* Badge */}
              {tier.badge && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gentry-gold text-gentry-black px-4 py-1 text-xs font-bold tracking-wider uppercase">
                  {tier.badge}
                </div>
              )}

              <div className="p-8">
                {/* Header */}
                <div className="text-center mb-6">
                  <h3 className="font-heading text-2xl text-gentry-black mb-4">{tier.name}</h3>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="font-heading text-4xl text-gentry-gold">{tier.price}</span>
                    <span className="text-gray-500 text-sm">{tier.period}</span>
                  </div>
                </div>

                {/* Divider */}
                <div className="w-full h-px bg-gray-200 mb-6" />

                {/* Benefits */}
                <ul className="space-y-4 mb-8">
                  {tier.benefits.map((benefit, benefitIndex) => (
                    <li key={benefitIndex} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-gentry-gold flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-600">{benefit}</span>
                    </li>
                  ))}
                </ul>

                {/* Value/Best For */}
                {tier.value && (
                  <div className="text-center mb-6">
                    <span className="inline-block bg-green-50 text-green-700 px-4 py-2 text-sm font-semibold">
                      {tier.value}
                    </span>
                  </div>
                )}

                {tier.bestFor && (
                  <p className="text-center text-gray-500 text-sm mb-6">
                    Best for: {tier.bestFor}
                  </p>
                )}

                {/* CTA */}
                <a
                  href="#booking"
                  className={`block w-full py-4 text-center font-semibold text-sm tracking-wider uppercase transition-all ${
                    tier.featured
                      ? 'bg-gentry-gold text-gentry-black hover:bg-gentry-gold/90'
                      : 'bg-gentry-black text-white hover:bg-gentry-charcoal'
                  }`}
                >
                  Join {tier.name.split(' ')[0]}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-4">Questions about membership?</p>
          <a
            href="https://wa.me/62812GENTRY?text=Halo,%20saya%20ingin%20bertanya%20tentang%20membership%20The%20Gentry%20Club"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-gentry-gold font-semibold tracking-wider uppercase hover:text-gentry-brown transition-colors"
          >
            Chat with us
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Membership;
