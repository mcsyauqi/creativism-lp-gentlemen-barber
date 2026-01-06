import { useState } from 'react';

const faqs = [
  {
    question: 'Berapa lama waktu tunggu untuk walk-in?',
    answer: 'Weekday daytime biasanya langsung dilayani atau tunggu 15 menit. Peak hours (after 5pm dan weekends) bisa 30-60 menit. Kami recommend booking untuk guaranteed slot.',
  },
  {
    question: 'Apakah ada style consultation?',
    answer: 'Absolutely. Setiap appointment dimulai dengan consultation. Show us reference photos, atau let our barber recommend based on face shape dan hair type Anda.',
  },
  {
    question: 'Produk apa yang dipakai?',
    answer: 'Kami pakai produk premium only - Layrite, Baxter of California, Proraso untuk shaving. Semua bisa dibeli di shop kami untuk home use.',
  },
  {
    question: 'Apakah ada parking?',
    answer: 'Street parking tersedia. Untuk weekend yang ramai, building sebelah ada paid parking atau gunakan ride-hailing.',
  },
  {
    question: 'Bisa request specific barber?',
    answer: 'Tentu! Saat booking, pilih preferred barber. Kalau tidak punya preference, kami assign based on availability dan specialty yang cocok dengan service Anda.',
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 dark-gradient">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-gentry-gold text-sm tracking-[0.3em] uppercase">Got Questions?</span>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-white mt-4 mb-6">
            Frequently Asked Questions
          </h2>
          <div className="w-24 h-0.5 bg-gentry-gold mx-auto" />
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`bg-gentry-charcoal border transition-all duration-300 ${
                openIndex === index
                  ? 'border-gentry-gold'
                  : 'border-gray-700 hover:border-gray-600'
              }`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left"
              >
                <span className="font-heading text-lg text-white pr-4">{faq.question}</span>
                <span className={`text-gentry-gold flex-shrink-0 transition-transform duration-300 ${
                  openIndex === index ? 'rotate-180' : ''
                }`}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </button>

              {/* Answer */}
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-5 pt-0">
                  <div className="h-px bg-gray-700 mb-5" />
                  <p className="text-gray-400 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* More Questions */}
        <div className="mt-12 text-center">
          <p className="text-gray-400 mb-4">Still have questions?</p>
          <a
            href="https://wa.me/62812GENTRY?text=Halo,%20saya%20punya%20pertanyaan%20tentang%20The%20Gentry"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-gentry-gold font-semibold tracking-wider uppercase hover:text-white transition-colors"
          >
            Chat with us on WhatsApp
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
