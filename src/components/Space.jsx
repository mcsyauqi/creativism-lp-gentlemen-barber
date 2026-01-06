const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1200&q=80',
    alt: 'Main cutting floor',
    caption: 'Classic barber chairs dengan leather dan chrome',
    span: 'md:col-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=80',
    alt: 'Waiting lounge',
    caption: 'Comfortable lounge dengan reading materials dan drinks',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1626808642875-0aa545482dfb?auto=format&fit=crop&w=800&q=80',
    alt: 'Products display',
    caption: 'Curated grooming products on display',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=800&q=80',
    alt: 'Shaving station',
    caption: 'Dedicated station untuk hot towel shaves',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=800&q=80',
    alt: 'Ambiance',
    caption: 'Mood lighting, vintage barbershop collectibles',
    span: '',
  },
];

const features = [
  '4 premium barber chairs',
  'Private shaving station',
  'Lounge dengan complimentary drinks',
  'Curated music playlist',
  'Climate controlled',
];

const Space = () => {
  return (
    <section id="space" className="py-24 bg-gentry-stone">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-gentry-gold text-sm tracking-[0.3em] uppercase">Step inside The Gentry</span>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-gentry-black mt-4 mb-6">
            The Space
          </h2>
          <div className="w-24 h-0.5 bg-gentry-gold mx-auto" />
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-3 gap-4 mb-12">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden ${image.span}`}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-gentry-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-white text-sm">{image.caption}</p>
                </div>
              </div>

              {/* Corner Accent */}
              <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-gentry-gold/0 group-hover:border-gentry-gold transition-colors duration-300" />
              <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-gentry-gold/0 group-hover:border-gentry-gold transition-colors duration-300" />
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="bg-white border border-gray-200 p-8 md:p-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="font-heading text-2xl text-gentry-black mb-6">Space Features</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-gentry-gold" />
                    <span className="text-gray-600">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Virtual Tour CTA */}
            <div className="flex-shrink-0">
              <a
                href="#"
                className="inline-flex items-center gap-3 bg-gentry-black text-white px-8 py-4 font-semibold text-sm tracking-wider uppercase hover:bg-gentry-charcoal transition-colors group"
              >
                <svg className="w-5 h-5 text-gentry-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Virtual Tour
                <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Space;
