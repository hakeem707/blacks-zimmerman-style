import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'James Mwangi',
      service: 'Hair Cut & Beard Trim',
      rating: 5,
      comment: 'Excellent service! The barbers are very skilled and professional. My haircut turned out exactly how I wanted it. Will definitely be coming back.',
      location: 'Zimmerman'
    },
    {
      name: 'Grace Wanjiku',
      service: 'Hair Styling & Treatment',
      rating: 5,
      comment: 'Amazing experience! The staff is friendly and the salon is very clean. My hair looks and feels fantastic after the deep conditioning treatment.',
      location: 'Kahawa West'
    },
    {
      name: 'David Ochieng',
      service: 'Dreadlock Maintenance',
      rating: 5,
      comment: 'Best dreadlock maintenance in Nairobi! They really know how to handle locs properly. Professional service and fair prices.',
      location: 'Roysambu'
    },
    {
      name: 'Mary Njeri',
      service: 'Braiding & Manicure',
      rating: 5,
      comment: 'Love this place! The braiding work is top-notch and the manicure was perfect. Great value for money and excellent customer service.',
      location: 'Githurai'
    },
    {
      name: 'Peter Kamau',
      service: 'Kids Haircut',
      rating: 5,
      comment: 'My son loves going here! The staff is great with kids and very patient. Clean environment and reasonable prices.',
      location: 'Zimmerman'
    },
    {
      name: 'Sarah Akinyi',
      service: 'Hair Relaxing & Styling',
      rating: 5,
      comment: 'Professional work and great atmosphere. The relaxing treatment was perfect and my hair came out beautifully styled. Highly recommend!',
      location: 'Kasarani'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`h-5 w-5 ${
          index < rating ? 'text-secondary fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section id="testimonials" className="py-20 bg-gray-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            What Our <span className="text-secondary">Clients Say</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it - hear from our satisfied customers
          </p>
        </div>

        {/* Main Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto mb-12">
          <Card className="shadow-xl border-none">
            <CardContent className="p-8 md:p-12">
              <div className="text-center">
                <Quote className="h-12 w-12 text-secondary mx-auto mb-6" />
                
                <p className="text-lg md:text-xl text-gray-700 mb-6 leading-relaxed italic">
                  "{testimonials[currentIndex].comment}"
                </p>
                
                <div className="flex justify-center mb-4">
                  {renderStars(testimonials[currentIndex].rating)}
                </div>
                
                <div className="border-t pt-6">
                  <h4 className="text-xl font-bold text-primary mb-1">
                    {testimonials[currentIndex].name}
                  </h4>
                  <p className="text-secondary font-medium mb-1">
                    {testimonials[currentIndex].service}
                  </p>
                  <p className="text-gray-600">
                    {testimonials[currentIndex].location}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation Buttons */}
          <div className="flex justify-center mt-6 space-x-4">
            <Button
              variant="outline"
              size="icon"
              onClick={prevTestimonial}
              className="border-secondary text-secondary hover:bg-secondary hover:text-primary"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            
            <Button
              variant="outline"
              size="icon"
              onClick={nextTestimonial}
              className="border-secondary text-secondary hover:bg-secondary hover:text-primary"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-4 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                  index === currentIndex ? 'bg-secondary' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Testimonial Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300 border-none">
              <CardContent className="p-6">
                <div className="flex mb-3">
                  {renderStars(testimonial.rating)}
                </div>
                <p className="text-gray-600 mb-4 italic">
                  "{testimonial.comment.substring(0, 100)}..."
                </p>
                <div className="border-t pt-3">
                  <h5 className="font-semibold text-primary">{testimonial.name}</h5>
                  <p className="text-sm text-secondary">{testimonial.service}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-lg text-gray-600 mb-6">
            Ready to join our happy customers?
          </p>
          <Button 
            onClick={() => window.open('https://wa.me/254745811038?text=Hello! I would like to book an appointment.', '_blank')}
            className="bg-secondary text-primary hover:bg-secondary/90 px-8 py-3 text-lg font-semibold"
          >
            Book Your Appointment
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;