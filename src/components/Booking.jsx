import { useState } from 'react';

const services = [
  { value: 'gentry-cut', label: 'The Gentry Cut - Rp 200.000', duration: 45 },
  { value: 'executive-cut', label: 'Executive Cut - Rp 150.000', duration: 30 },
  { value: 'hot-towel-shave', label: 'Hot Towel Shave - Rp 175.000', duration: 30 },
  { value: 'beard-grooming', label: 'Beard Grooming - Rp 100.000', duration: 20 },
  { value: 'full-gentry', label: 'The Full Gentry - Rp 400.000', duration: 90 },
  { value: 'kids-cut', label: 'Kids Cut - Rp 100.000', duration: 20 },
];

const barbers = [
  { value: 'any', label: 'Any Available Barber' },
  { value: 'reza', label: "Reza 'The Maestro'" },
  { value: 'denny', label: "Denny 'Blade'" },
  { value: 'ari', label: "Ari 'The Artist'" },
  { value: 'bayu', label: 'Bayu' },
];

const timeSlots = [
  '10:00', '10:30', '11:00', '11:30', '12:00', '12:30',
  '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30', '18:00', '18:30',
  '19:00', '19:30', '20:00', '20:30',
];

const Booking = () => {
  const [formData, setFormData] = useState({
    service: '',
    barber: 'any',
    date: '',
    time: '',
    name: '',
    phone: '',
    notes: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission - in production, this would send to backend/WhatsApp
    const whatsappMessage = `Halo The Gentry! Saya ingin booking:

Service: ${services.find(s => s.value === formData.service)?.label || formData.service}
Barber: ${barbers.find(b => b.value === formData.barber)?.label || formData.barber}
Tanggal: ${formData.date}
Jam: ${formData.time}
Nama: ${formData.name}
Notes: ${formData.notes || '-'}`;

    const encodedMessage = encodeURIComponent(whatsappMessage);
    window.open(`https://wa.me/62812GENTRY?text=${encodedMessage}`, '_blank');
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Get minimum date (today)
  const today = new Date().toISOString().split('T')[0];

  return (
    <section id="booking" className="py-24 dark-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-gentry-gold text-sm tracking-[0.3em] uppercase">Walk-ins welcome, appointments preferred</span>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-white mt-4 mb-6">
            Book Your Appointment
          </h2>
          <div className="w-24 h-0.5 bg-gentry-gold mx-auto" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Booking Form */}
          <div className="bg-gentry-charcoal border border-gray-700 p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Service Selection */}
              <div>
                <label className="block text-gray-300 text-sm mb-2">Select Service *</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full bg-gentry-black border border-gray-600 text-white px-4 py-3 focus:border-gentry-gold focus:outline-none transition-colors"
                >
                  <option value="">Choose a service...</option>
                  {services.map((service) => (
                    <option key={service.value} value={service.value}>
                      {service.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Barber Selection */}
              <div>
                <label className="block text-gray-300 text-sm mb-2">Preferred Barber</label>
                <select
                  name="barber"
                  value={formData.barber}
                  onChange={handleChange}
                  className="w-full bg-gentry-black border border-gray-600 text-white px-4 py-3 focus:border-gentry-gold focus:outline-none transition-colors"
                >
                  {barbers.map((barber) => (
                    <option key={barber.value} value={barber.value}>
                      {barber.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date & Time */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-300 text-sm mb-2">Date *</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    min={today}
                    required
                    className="w-full bg-gentry-black border border-gray-600 text-white px-4 py-3 focus:border-gentry-gold focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm mb-2">Time *</label>
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                    className="w-full bg-gentry-black border border-gray-600 text-white px-4 py-3 focus:border-gentry-gold focus:outline-none transition-colors"
                  >
                    <option value="">Select time...</option>
                    {timeSlots.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Personal Info */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-300 text-sm mb-2">Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="w-full bg-gentry-black border border-gray-600 text-white px-4 py-3 focus:border-gentry-gold focus:outline-none transition-colors placeholder:text-gray-500"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm mb-2">Phone/WhatsApp *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="0812-xxxx-xxxx"
                    className="w-full bg-gentry-black border border-gray-600 text-white px-4 py-3 focus:border-gentry-gold focus:outline-none transition-colors placeholder:text-gray-500"
                  />
                </div>
              </div>

              {/* Special Requests */}
              <div>
                <label className="block text-gray-300 text-sm mb-2">Special Requests</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Any specific requests or style references..."
                  className="w-full bg-gentry-black border border-gray-600 text-white px-4 py-3 focus:border-gentry-gold focus:outline-none transition-colors resize-none placeholder:text-gray-500"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-gentry-gold text-gentry-black py-4 font-semibold text-sm tracking-wider uppercase hover:bg-gentry-gold/90 transition-all flex items-center justify-center gap-3"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Confirm Booking
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            {/* Alternative Contact */}
            <div className="bg-gentry-charcoal border border-gray-700 p-8">
              <h3 className="font-heading text-2xl text-white mb-6">Prefer to call?</h3>
              <div className="space-y-4">
                <a
                  href="tel:021555GENTRY"
                  className="flex items-center gap-4 text-gray-300 hover:text-gentry-gold transition-colors group"
                >
                  <div className="w-12 h-12 bg-gentry-gold/10 flex items-center justify-center text-gentry-gold group-hover:bg-gentry-gold group-hover:text-gentry-black transition-all">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <span className="text-lg">021-555-GENTRY</span>
                </a>

                <a
                  href="https://wa.me/62812GENTRY"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-gray-300 hover:text-gentry-gold transition-colors group"
                >
                  <div className="w-12 h-12 bg-gentry-gold/10 flex items-center justify-center text-gentry-gold group-hover:bg-gentry-gold group-hover:text-gentry-black transition-all">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  </div>
                  <span className="text-lg">WhatsApp: 0812-GENTRY</span>
                </a>
              </div>
            </div>

            {/* Walk-in Policy */}
            <div className="bg-gentry-charcoal border border-gray-700 p-8">
              <h3 className="font-heading text-xl text-white mb-4">Walk-in Policy</h3>
              <p className="text-gray-400 leading-relaxed">
                Walk-ins welcome, tapi di peak hours (weekend, after office hours) waiting time bisa 30-60 menit. Book ahead untuk guaranteed slot.
              </p>
            </div>

            {/* Cancellation */}
            <div className="bg-gentry-charcoal border border-gray-700 p-8">
              <h3 className="font-heading text-xl text-white mb-4">Cancellation Policy</h3>
              <p className="text-gray-400 leading-relaxed">
                Reschedule atau cancel minimal 2 jam sebelumnya via WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Booking;
