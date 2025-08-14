import { Phone, MapPin, Clock, MessageCircle, Mail, Instagram, Facebook } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      details: '+254 745 811 038',
      action: () => window.open('tel:+254745811038')
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      details: 'Chat with us instantly',
      action: () => window.open('https://wa.me/254745811038?text=Hello! I would like to book an appointment.', '_blank')
    },
    {
      icon: MapPin,
      title: 'Location',
      details: 'Zimmerman Base Road, Nairobi',
      action: () => window.open('https://maps.google.com/?q=Zimmerman+Base+Road+Nairobi+Blacks+Barbershop', '_blank')
    },
    {
      icon: Clock,
      title: 'Working Hours',
      details: '8:00 AM - 10:00 PM Daily',
      action: null
    }
  ];

  const socialMedia = [
    { icon: Instagram, name: 'Instagram', url: '#' },
    { icon: Facebook, name: 'Facebook', url: '#' },
  ];

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Get In <span className="text-secondary">Touch</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Ready for your next great look? Contact us to book your appointment
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-bold text-primary mb-8">
              Visit Us Today
            </h3>
            
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {contactInfo.map((info, index) => (
                <Card 
                  key={index} 
                  className={`hover:shadow-lg transition-shadow duration-300 border-none shadow-md ${
                    info.action ? 'cursor-pointer hover:scale-105 transform transition-transform' : ''
                  }`}
                  onClick={info.action || undefined}
                >
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <info.icon className="h-8 w-8 text-secondary" />
                    </div>
                    <h4 className="font-semibold text-primary mb-2">{info.title}</h4>
                    <p className="text-gray-600">{info.details}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="space-y-4">
              <Button 
                onClick={() => window.open('https://wa.me/254745811038?text=Hello! I would like to book an appointment.', '_blank')}
                className="w-full bg-secondary text-primary hover:bg-secondary/90 py-6 text-lg font-semibold"
              >
                <MessageCircle className="mr-3 h-5 w-5" />
                Book via WhatsApp
              </Button>
              
              <Button 
                onClick={() => window.open('tel:+254745811038')}
                variant="outline"
                className="w-full border-secondary text-secondary hover:bg-secondary hover:text-primary py-6 text-lg font-semibold"
              >
                <Phone className="mr-3 h-5 w-5" />
                Call Now
              </Button>
            </div>

            {/* Social Media */}
            <div className="mt-8">
              <h4 className="font-semibold text-primary mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                {socialMedia.map((social, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="icon"
                    className="border-secondary text-secondary hover:bg-secondary hover:text-primary"
                    onClick={() => window.open(social.url, '_blank')}
                  >
                    <social.icon className="h-5 w-5" />
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Map and Location Details */}
          <div>
            <h3 className="text-2xl font-bold text-primary mb-8">
              Find Our Location
            </h3>
            
            {/* Map Placeholder */}
            <div className="bg-gray-200 rounded-lg h-64 mb-6 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-primary/20"></div>
              <div className="relative z-10 text-center">
                <MapPin className="h-16 w-16 text-secondary mx-auto mb-4" />
                <p className="text-lg font-semibold text-primary mb-2">Blacks Barbershop & Salon</p>
                <p className="text-gray-600">Zimmerman Base Road, Nairobi</p>
                <Button 
                  className="mt-4 bg-secondary text-primary hover:bg-secondary/90"
                  onClick={() => window.open('https://maps.google.com/?q=Zimmerman+Base+Road+Nairobi+Blacks+Barbershop', '_blank')}
                >
                  Open in Google Maps
                </Button>
              </div>
            </div>

            {/* Directions */}
            <Card className="border-none shadow-lg">
              <CardContent className="p-6">
                <h4 className="font-semibold text-primary mb-4">How to Find Us</h4>
                <div className="space-y-3 text-gray-600">
                  <p>• Located on Zimmerman Base Road</p>
                  <p>• Near Zimmerman Police Station</p>
                  <p>• Easy access by matatu or private transport</p>
                  <p>• Look for our distinctive black and gold signage</p>
                </div>
                
                <div className="mt-6 p-4 bg-secondary/10 rounded-lg">
                  <h5 className="font-semibold text-primary mb-2">Operating Hours</h5>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p>Monday - Sunday: 8:00 AM - 10:00 PM</p>
                    <p>No appointment needed for basic services</p>
                    <p>WhatsApp booking recommended for packages</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="mt-12 text-center p-6 bg-gray-light rounded-lg">
          <h4 className="font-semibold text-primary mb-2">Need Immediate Service?</h4>
          <p className="text-gray-600 mb-4">
            We accept walk-ins for most services, but booking ahead ensures your preferred time slot.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => window.open('https://wa.me/254745811038?text=Hello! Do you have any available slots right now?', '_blank')}
              className="bg-secondary text-primary hover:bg-secondary/90"
            >
              Check Availability
            </Button>
            <Button 
              onClick={() => window.open('tel:+254745811038')}
              variant="outline"
              className="border-secondary text-secondary hover:bg-secondary hover:text-primary"
            >
              Call for Walk-in
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;