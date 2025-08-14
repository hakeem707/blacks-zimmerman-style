import { Phone, MapPin, Instagram, Facebook, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Business Info */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-secondary mb-4">
              Blacks Barbershop & Salon
            </h3>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Your premier destination for professional grooming and styling in Nairobi. 
              Experience the difference with our skilled barbers and stylists.
            </p>
            <div className="space-y-2">
              <div className="flex items-center">
                <MapPin className="h-4 w-4 text-secondary mr-2" />
                <span>Zimmerman Base Road, Nairobi</span>
              </div>
              <div className="flex items-center">
                <Phone className="h-4 w-4 text-secondary mr-2" />
                <span>+254 745 811 038</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-secondary mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'About Us', 'Services', 'Gallery', 'Pricing', 'Contact'].map((item) => (
                <li key={item}>
                  <a 
                    href={`#${item.toLowerCase().replace(' ', '')}`}
                    className="text-gray-300 hover:text-secondary transition-colors duration-200"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="text-lg font-semibold text-secondary mb-4">Connect</h4>
            <div className="space-y-3">
              <a 
                href="https://wa.me/254745811038"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-gray-300 hover:text-secondary transition-colors duration-200"
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                WhatsApp
              </a>
              <div className="flex space-x-3 mt-4">
                <a href="#" className="text-gray-300 hover:text-secondary transition-colors duration-200">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="#" className="text-gray-300 hover:text-secondary transition-colors duration-200">
                  <Facebook className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300">
            © 2024 Blacks Barbershop & Salon. All rights reserved. | 
            <span className="text-secondary"> Professional Grooming in Nairobi</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;