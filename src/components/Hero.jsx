const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center dark-gradient overflow-hidden">
      {/* Background Image Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=2070&q=80')`,
        }}
      />

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-gentry-black/70 via-gentry-black/50 to-gentry-black" />

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gentry-gold/50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gentry-gold/50 to-transparent" />

      {/* Subtle Pattern Overlay */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23B8860B' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Establishment Tag */}
        <div className="animate-fade-in-up mb-8">
          <span className="inline-block text-gentry-gold text-sm tracking-[0.3em] uppercase border border-gentry-gold/30 px-6 py-2">
            Est. 2018 | Jakarta
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white mb-6 animate-fade-in-up animation-delay-200 text-shadow">
          The Art of <span className="text-gentry-gold">Grooming</span>
        </h1>

        {/* Subheadline */}
        <p className="text-gray-300 text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto mb-10 animate-fade-in-up animation-delay-400 leading-relaxed">
          Lebih dari sekadar barbershop. The Gentry adalah sanctuary untuk pria yang menghargai presisi, kualitas, dan ritual grooming yang sesungguhnya.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-600">
          <a
            href="#booking"
            className="inline-flex items-center justify-center gap-3 bg-gentry-gold text-gentry-black px-8 py-4 font-semibold text-sm tracking-wider uppercase hover:bg-gentry-gold/90 transition-all hover:shadow-lg hover:shadow-gentry-gold/20"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Book Appointment
          </a>
          <a
            href="#services"
            className="inline-flex items-center justify-center gap-3 border-2 border-white/30 text-white px-8 py-4 font-semibold text-sm tracking-wider uppercase hover:border-gentry-gold hover:text-gentry-gold transition-all"
          >
            Explore Services
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </a>
        </div>

        {/* Quick Info */}
        <div className="mt-16 flex flex-wrap justify-center gap-8 text-gray-400 text-sm tracking-wider animate-fade-in animation-delay-600">
          <div className="flex items-center gap-2">
            <div className="w-1 h-1 bg-gentry-gold rounded-full" />
            <span>Premium Cuts</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1 h-1 bg-gentry-gold rounded-full" />
            <span>Hot Towel Shaves</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1 h-1 bg-gentry-gold rounded-full" />
            <span>Grooming Products</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <a href="#experience" className="text-gentry-gold/50 hover:text-gentry-gold transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </a>
      </div>

      {/* Side Decorative Lines */}
      <div className="hidden lg:block absolute left-8 top-1/2 transform -translate-y-1/2">
        <div className="w-px h-32 bg-gradient-to-b from-transparent via-gentry-gold/30 to-transparent" />
      </div>
      <div className="hidden lg:block absolute right-8 top-1/2 transform -translate-y-1/2">
        <div className="w-px h-32 bg-gradient-to-b from-transparent via-gentry-gold/30 to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
