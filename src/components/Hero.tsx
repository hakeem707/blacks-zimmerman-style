import { Button } from '@/components/ui/button';
import { MessageCircle, MapPin } from 'lucide-react';

const Hero = () => {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/254745811038?text=Hello! I would like to book an appointment at Blacks Barbershop & Salon.', '_blank');
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary via-gray-dark to-primary">
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Look Sharp.
          <span className="block text-secondary">Feel Confident.</span>
        </h1>
        
        <p className="text-lg sm:text-xl text-gray-light mb-8 max-w-2xl mx-auto">
          Experience premium grooming services at Nairobi's finest barbershop and salon. 
          Professional cuts, styling, and treatments for men, women, and kids.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            onClick={handleWhatsAppClick}
            className="bg-secondary text-primary hover:bg-secondary/90 text-lg px-8 py-6 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            Book Now on WhatsApp
          </Button>
          
          <Button 
            variant="outline"
            className="text-white border-white hover:bg-white hover:text-primary text-lg px-8 py-6 rounded-lg font-semibold transition-all duration-300"
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <MapPin className="mr-2 h-5 w-5" />
            Find Us
          </Button>
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-secondary font-semibold mb-2">Located at</p>
          <p className="text-white text-lg">Zimmerman Base Road, Nairobi</p>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;