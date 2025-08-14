import { Award, Users, Clock, Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const About = () => {
  const stats = [
    { icon: Users, number: '500+', label: 'Happy Clients' },
    { icon: Award, number: '5+', label: 'Years Experience' },
    { icon: Clock, number: '8AM-8PM', label: 'Working Hours' },
    { icon: Star, number: '4.9/5', label: 'Customer Rating' },
  ];

  return (
    <section id="about" className="py-20 bg-gray-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            About <span className="text-secondary">Blacks Barbershop & Salon</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Your premier destination for professional grooming and styling in Nairobi
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl font-bold text-primary mb-6">
              Excellence in Every Cut, Style in Every Service
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              At Blacks Barbershop & Salon, we believe that great grooming is an art form. 
              Located in the heart of Zimmerman, Nairobi, we've been serving our community 
              with passion and expertise, creating looks that boost confidence and express individuality.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Our team of skilled professionals specializes in both traditional barbering 
              and modern salon services, ensuring that every client - men, women, and children - 
              receives personalized care and exceptional results.
            </p>
            <div className="space-y-3">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                <span className="text-gray-700">Expert barbers and stylists</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                <span className="text-gray-700">Premium quality products</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                <span className="text-gray-700">Hygienic and comfortable environment</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                <span className="text-gray-700">Affordable luxury for everyone</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <img 
              src="/lovable-uploads/e1e2fb47-df5b-4ffe-8aef-8188ee58c23e.png" 
              alt="Blacks Barbershop Interior" 
              className="rounded-lg shadow-lg w-full h-96 object-cover"
            />
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-secondary rounded-full flex items-center justify-center">
              <Award className="h-12 w-12 text-primary" />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-8 w-8 text-secondary" />
                </div>
                <div className="text-2xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;