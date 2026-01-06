const barbers = [
  {
    name: "Reza 'The Maestro'",
    title: 'Head Barber',
    specialty: 'Classic cuts, precision fades',
    experience: '12 years',
    bio: 'Started cutting hair at 16. Trained in London. Known for perfectionism dan ability to recommend the right style untuk face shape Anda.',
    quote: 'A good haircut changes how you see yourself. A great haircut changes how the world sees you.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: "Denny 'Blade'",
    title: 'Senior Barber',
    specialty: 'Hot towel shaves, beard sculpting',
    experience: '8 years',
    bio: 'Former hotel spa therapist. His hot towel shaves are legendary - clients book months in advance.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: "Ari 'The Artist'",
    title: 'Barber',
    specialty: 'Modern styles, textured cuts, hair designs',
    experience: '6 years',
    bio: 'The go-to guy untuk styles yang lebih contemporary dan edgy. Follows the latest trends.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Bayu',
    title: 'Junior Barber',
    specialty: 'All-rounder',
    experience: '3 years',
    bio: 'Rising talent yang sudah membuktikan diri. Fast and precise.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
  },
];

const Barbers = () => {
  return (
    <section id="barbers" className="py-24 bg-gentry-stone">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-gentry-gold text-sm tracking-[0.3em] uppercase">Meet the team behind the chairs</span>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-gentry-black mt-4 mb-6">
            The Craftsmen
          </h2>
          <div className="w-24 h-0.5 bg-gentry-gold mx-auto" />
        </div>

        {/* Barbers Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {barbers.map((barber, index) => (
            <div
              key={index}
              className="group bg-white border border-gray-200 overflow-hidden hover:border-gentry-gold/50 transition-all duration-300 hover-lift"
            >
              {/* Image */}
              <div className="relative h-72 overflow-hidden">
                <img
                  src={barber.image}
                  alt={barber.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gentry-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Experience Badge */}
                <div className="absolute top-4 right-4 bg-gentry-gold text-gentry-black px-3 py-1 text-xs font-bold">
                  {barber.experience}
                </div>

                {/* Hover Bio */}
                <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white text-sm">{barber.bio}</p>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-heading text-xl text-gentry-black">{barber.name}</h3>
                <p className="text-gentry-gold text-sm font-semibold mb-2">{barber.title}</p>
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z" />
                  </svg>
                  {barber.specialty}
                </div>

                {barber.quote && (
                  <blockquote className="mt-4 pt-4 border-t border-gray-100 text-gray-500 text-sm italic">
                    "{barber.quote}"
                  </blockquote>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-gray-500 mt-12 text-sm">
          Request your preferred barber saat booking
        </p>
      </div>
    </section>
  );
};

export default Barbers;
