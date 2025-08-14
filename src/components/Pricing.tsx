import { Check } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Pricing = () => {
  const pricingData = [
    {
      category: 'Men\'s Services',
      services: [
        { name: 'Basic Haircut', price: 'KSh 200' },
        { name: 'Premium Cut & Style', price: 'KSh 500' },
        { name: 'Beard Trim', price: 'KSh 100' },
        { name: 'Mustache Styling', price: 'KSh 150' },
        { name: 'Hair Wash & Cut', price: 'KSh 400' },
        { name: 'Complete Grooming Package', price: 'KSh 700' }
      ]
    },
    {
      category: 'Women\'s Services',
      services: [
        { name: 'Hair Cut & Blow Dry', price: 'KSh 600' },
        { name: 'Hair Styling', price: 'KSh 800' },
        { name: 'Hair Treatment', price: 'KSh 1,000' },
        { name: 'Hair Relaxing', price: 'KSh 1,200' },
        { name: 'Hair Coloring', price: 'KSh 1,500' },
        { name: 'Deep Conditioning', price: 'KSh 800' }
      ]
    },
    {
      category: 'Braiding & Styling',
      services: [
        { name: 'Cornrows', price: 'KSh 800' },
        { name: 'Box Braids', price: 'KSh 1,500' },
        { name: 'Dreadlocks (New)', price: 'KSh 2,000' },
        { name: 'Dreadlock Maintenance', price: 'KSh 800' },
        { name: 'Ghana Weaving', price: 'KSh 1,000' },
        { name: 'Hair Extensions', price: 'KSh 1,200' }
      ]
    },
    {
      category: 'Kids & Others',
      services: [
        { name: 'Kids Haircut (Under 12)', price: 'KSh 100' },
        { name: 'Kids Styling', price: 'KSh 150' },
        { name: 'Manicure', price: 'KSh 500' },
        { name: 'Pedicure', price: 'KSh 600' },
        { name: 'Eyebrow Shaping', price: 'KSh 300' },
        { name: 'Facial Treatment', price: 'KSh 800' }
      ]
    }
  ];

  const packages = [
    {
      name: 'Basic Package',
      price: 'KSh 800',
      description: 'Perfect for regular maintenance',
      features: [
        'Haircut & Styling',
        'Hair Wash',
        'Basic Conditioning',
        'Blow Dry'
      ],
      popular: false
    },
    {
      name: 'Premium Package',
      price: 'KSh 1,500',
      description: 'Our most popular choice',
      features: [
        'Premium Cut & Style',
        'Hair Wash & Treatment',
        'Beard Trim (for men)',
        'Deep Conditioning',
        'Scalp Massage',
        'Styling Products'
      ],
      popular: true
    },
    {
      name: 'VIP Package',
      price: 'KSh 2,500',
      description: 'Complete luxury experience',
      features: [
        'Complete Hair Makeover',
        'Professional Consultation',
        'Premium Hair Treatment',
        'Manicure & Pedicure',
        'Facial Treatment',
        'Refreshments',
        'Take-home Products'
      ],
      popular: false
    }
  ];

  const handleWhatsAppBooking = (serviceName: string) => {
    window.open(`https://wa.me/254745811038?text=Hello! I would like to book the ${serviceName}. Please let me know your availability.`, '_blank');
  };

  return (
    <section id="pricing" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Our <span className="text-secondary">Pricing</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Affordable luxury with transparent pricing for all our services
          </p>
        </div>

        {/* Service Packages */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {packages.map((pkg, index) => (
            <Card key={index} className={`relative ${pkg.popular ? 'border-secondary border-2 shadow-xl' : 'border-gray-200 shadow-lg'} hover:shadow-xl transition-shadow duration-300`}>
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-secondary text-primary px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}
              
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-xl font-bold text-primary">{pkg.name}</CardTitle>
                <div className="text-3xl font-bold text-secondary mb-2">{pkg.price}</div>
                <p className="text-gray-600">{pkg.description}</p>
              </CardHeader>
              
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {pkg.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <Check className="h-4 w-4 text-secondary mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  onClick={() => handleWhatsAppBooking(pkg.name)}
                  className={`w-full ${pkg.popular ? 'bg-secondary text-primary hover:bg-secondary/90' : 'bg-primary text-white hover:bg-primary/90'} transition-colors duration-300`}
                >
                  Book {pkg.name}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Individual Services */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pricingData.map((category, categoryIndex) => (
            <div key={categoryIndex}>
              <h3 className="text-xl font-bold text-primary mb-6 border-b border-secondary pb-2">
                {category.category}
              </h3>
              <div className="space-y-3">
                {category.services.map((service, serviceIndex) => (
                  <div key={serviceIndex} className="flex justify-between items-center py-2 hover:bg-gray-50 px-2 rounded transition-colors duration-200">
                    <span className="text-gray-700">{service.name}</span>
                    <span className="font-semibold text-secondary">{service.price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 p-6 bg-gray-light rounded-lg">
          <p className="text-lg text-gray-600 mb-4">
            <strong>Note:</strong> Prices may vary based on hair length, complexity, and additional services. 
            Contact us for a personalized quote.
          </p>
          <Button 
            onClick={() => handleWhatsAppBooking('Custom Quote')}
            variant="outline"
            className="border-secondary text-secondary hover:bg-secondary hover:text-primary"
          >
            Get Custom Quote
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Pricing;