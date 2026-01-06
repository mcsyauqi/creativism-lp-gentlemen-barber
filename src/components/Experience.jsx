const experiencePoints = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z" />
      </svg>
    ),
    title: 'Master Barbers',
    description: 'Tim kami bukan sekadar tukang cukur. Mereka adalah craftsmen dengan minimal 5 tahun pengalaman, trained dalam classic dan modern techniques. Setiap barber punya specialty dan loyal clientele.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    title: 'Products Terbaik',
    description: 'Kami hanya menggunakan produk premium - Layrite, Baxter of California, Proraso. Tidak ada produk murahan yang merusak rambut dan kulit Anda.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'The Ritual',
    description: 'Setiap kunjungan dimulai dengan welcome drink - pilih coffee, whiskey, atau cold beer. Relax, nikmati hot towel treatment, dan keluar sebagai versi terbaik dari diri Anda.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    title: 'Sanctuary Atmosphere',
    description: "Interior yang terinspirasi gentleman's club - leather chairs, wood paneling, jazz atau rock classics. No kids running around, no rush. This is your time.",
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-gentry-stone">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-gentry-gold text-sm tracking-[0.3em] uppercase">What Sets Us Apart</span>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-gentry-black mt-4 mb-6">
            The Gentry Experience
          </h2>
          <div className="w-24 h-0.5 bg-gentry-gold mx-auto" />
        </div>

        {/* Experience Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {experiencePoints.map((point, index) => (
            <div
              key={index}
              className="group bg-white p-8 lg:p-10 border border-gray-200 hover:border-gentry-gold/50 transition-all duration-300 hover-lift"
            >
              <div className="flex items-start gap-6">
                {/* Icon */}
                <div className="flex-shrink-0 w-16 h-16 bg-gentry-black flex items-center justify-center text-gentry-gold group-hover:bg-gentry-gold group-hover:text-gentry-black transition-all duration-300">
                  {point.icon}
                </div>

                {/* Content */}
                <div>
                  <h3 className="font-heading text-2xl text-gentry-black mb-3">
                    {point.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-6">Ready to experience the difference?</p>
          <a
            href="#booking"
            className="inline-flex items-center gap-2 text-gentry-gold font-semibold tracking-wider uppercase hover:text-gentry-brown transition-colors"
          >
            Book Your First Visit
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Experience;
