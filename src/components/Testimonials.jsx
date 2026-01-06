const testimonials = [
  {
    quote: 'Sudah 4 tahun tidak pernah potong rambut di tempat lain. Reza tahu persis style saya, bahkan tanpa banyak ngomong hasilnya selalu on point. The whiskey helps too.',
    name: 'Andi Wijaya',
    title: 'Lawyer',
    memberSince: '2020',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
  },
  {
    quote: "Hot towel shave di sini adalah pengalaman yang setiap pria harus rasakan setidaknya sekali. I'm addicted. Monthly ritual sekarang.",
    name: 'Budi Santoso',
    title: 'Executive',
    service: 'Hot Towel Shave',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  },
  {
    quote: 'Finally, barbershop yang ngerti. Nggak perlu jelaskan panjang lebar, mereka tahu apa yang bagus untuk face shape dan hair type saya.',
    name: 'Reno Pratama',
    title: 'Creative Director',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
  },
];

const stats = [
  { value: '10,000+', label: 'haircuts per year' },
  { value: '4.9/5', label: 'Google rating' },
  { value: '200+', label: 'active members' },
];

const Testimonials = () => {
  return (
    <section className="py-24 dark-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-gentry-gold text-sm tracking-[0.3em] uppercase">What Gentlemen Say</span>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-white mt-4 mb-6">
            Testimonials
          </h2>
          <div className="w-24 h-0.5 bg-gentry-gold mx-auto" />
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gentry-charcoal border border-gray-700 p-8 hover:border-gentry-gold/50 transition-all duration-300 hover-lift"
            >
              {/* Quote Icon */}
              <div className="text-gentry-gold mb-6">
                <svg className="w-10 h-10 opacity-50" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>

              {/* Quote */}
              <blockquote className="text-gray-300 text-lg leading-relaxed mb-6">
                "{testimonial.quote}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-gray-700">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover grayscale"
                />
                <div>
                  <p className="text-white font-semibold">{testimonial.name}</p>
                  <p className="text-gray-500 text-sm">{testimonial.title}</p>
                  {testimonial.memberSince && (
                    <p className="text-gentry-gold text-xs">Member since {testimonial.memberSince}</p>
                  )}
                  {testimonial.service && (
                    <p className="text-gentry-gold text-xs">{testimonial.service}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="font-heading text-5xl text-gentry-gold mb-2">{stat.value}</div>
              <div className="text-gray-400 uppercase tracking-wider text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
