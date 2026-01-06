const Footer = () => {
  const currentYear = new Date().getFullYear();

  const services = [
    { name: 'The Gentry Cut', href: '#services' },
    { name: 'Hot Towel Shave', href: '#services' },
    { name: 'Beard Grooming', href: '#services' },
    { name: 'The Full Gentry', href: '#services' },
  ];

  const info = [
    { name: 'The Barbers', href: '#barbers' },
    { name: 'The Shop', href: '#shop' },
    { name: 'Membership', href: '#membership' },
    { name: 'Book Now', href: '#booking' },
  ];

  return (
    <footer className="bg-gentry-black border-t border-gray-800">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gentry-gold flex items-center justify-center">
                <span className="font-heading text-2xl font-bold text-gentry-black">G</span>
              </div>
              <div>
                <span className="font-heading text-xl text-white tracking-wide block">
                  THE GENTRY
                </span>
                <span className="text-gray-500 text-xs tracking-wider">BARBERSHOP</span>
              </div>
            </a>
            <p className="text-gentry-gold text-sm italic mb-4">"Where Gentlemen Are Made"</p>
            <p className="text-gray-500 text-sm">Est. 2018</p>

            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              <a
                href="https://instagram.com/thegentry.id"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gentry-charcoal flex items-center justify-center text-gray-400 hover:text-gentry-gold hover:bg-gentry-charcoal/80 transition-all"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a
                href="https://youtube.com/@thegentryid"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gentry-charcoal flex items-center justify-center text-gray-400 hover:text-gentry-gold hover:bg-gentry-charcoal/80 transition-all"
                aria-label="YouTube"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="font-heading text-lg text-white mb-6">Services</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a
                    href={service.href}
                    className="text-gray-400 hover:text-gentry-gold transition-colors text-sm"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Info Column */}
          <div>
            <h4 className="font-heading text-lg text-white mb-6">Info</h4>
            <ul className="space-y-3">
              {info.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    className="text-gray-400 hover:text-gentry-gold transition-colors text-sm"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Column */}
          <div>
            <h4 className="font-heading text-lg text-white mb-6">Connect</h4>
            <address className="not-italic space-y-3 text-sm">
              <p className="text-gray-400">
                Jl. Senopati No. 88<br />
                Kebayoran Baru<br />
                Jakarta Selatan
              </p>
              <a href="tel:021555GENTRY" className="block text-gray-400 hover:text-gentry-gold transition-colors">
                021-555-GENTRY
              </a>
              <a href="https://wa.me/62812GENTRY" target="_blank" rel="noopener noreferrer" className="block text-gray-400 hover:text-gentry-gold transition-colors">
                0812-GENTRY
              </a>
              <a href="https://instagram.com/thegentry.id" target="_blank" rel="noopener noreferrer" className="block text-gentry-gold hover:text-white transition-colors">
                @thegentry.id
              </a>
            </address>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">
              &copy; {currentYear} The Gentry Barbershop. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm">
              Created by{' '}
              <a
                href="https://creativism.id"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gentry-gold hover:text-white transition-colors"
              >
                Creativism
              </a>
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-500 hover:text-gentry-gold transition-colors">
                Privacy
              </a>
              <a href="#" className="text-gray-500 hover:text-gentry-gold transition-colors">
                Terms
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
