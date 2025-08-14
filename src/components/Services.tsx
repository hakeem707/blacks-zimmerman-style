import { Scissors, Brush, Sparkles, Hand, Crown, Palette } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const Services = () => {
  const services = [
    {
      icon: Scissors,
      title: 'Professional Haircuts',
      description: 'Expert cuts for men, women, and kids. From classic to trendy styles.',
      features: ['Beard trimming', 'Hair washing', 'Styling']
    },
    {
      icon: Crown,
      title: 'Hair Styling & Braiding',
      description: 'Creative braiding, cornrows, dreadlocks, and artistic hair designs.',
      features: ['Cornrows', 'Box braids', 'Dreadlocks']
    },
    {
      icon: Sparkles,
      title: 'Hair Treatments',
      description: 'Nourishing treatments to keep your hair healthy and vibrant.',
      features: ['Deep conditioning', 'Hair steaming', 'Scalp treatments']
    },
    {
      icon: Brush,
      title: 'Beard Grooming',
      description: 'Complete beard care including trimming, shaping, and grooming.',
      features: ['Beard trimming', 'Mustache styling', 'Beard oil treatment']
    },
    {
      icon: Hand,
      title: 'Manicure & Pedicure',
      description: 'Professional nail care services for perfectly groomed hands and feet.',
      features: ['Nail cutting', 'Cuticle care', 'Polish application']
    },
    {
      icon: Palette,
      title: 'Hair Coloring & Relaxing',
      description: 'Professional hair coloring, relaxing, and chemical treatments.',
      features: ['Hair coloring', 'Relaxing', 'Perming']
    }
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Our <span className="text-secondary">Services</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive grooming and styling services for the whole family
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-none shadow-lg">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-secondary/20 transition-colors duration-300">
                  <service.icon className="h-8 w-8 text-secondary" />
                </div>
                
                <h3 className="text-xl font-bold text-primary mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                
                <div className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-3"></div>
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-lg text-gray-600 mb-6">
            Can't find what you're looking for? We offer custom styling and specialized treatments.
          </p>
          <a 
            href="https://wa.me/254745811038?text=Hello! I would like to inquire about your services."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 bg-secondary text-primary font-semibold rounded-lg hover:bg-secondary/90 transition-colors duration-300"
          >
            Ask About Custom Services
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;