import { useState } from 'react';
import { X } from 'lucide-react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryImages = [
    {
      src: '/lovable-uploads/711896ed-8e48-4256-b1e5-464e05062f04.png',
      alt: 'Blacks Barbershop Storefront',
      category: 'storefront'
    },
    {
      src: '/lovable-uploads/e1e2fb47-df5b-4ffe-8aef-8188ee58c23e.png',
      alt: 'Salon Interior - Seating Area',
      category: 'interior'
    },
    {
      src: '/lovable-uploads/8d83c88d-ccc1-4029-b5a9-a2e555cd1b1c.png',
      alt: 'Professional Workspace',
      category: 'workspace'
    },
    {
      src: '/lovable-uploads/2a049caa-62f8-4a7e-bff2-6cb876246e64.png',
      alt: 'Happy Young Client',
      category: 'clients'
    },
    {
      src: '/lovable-uploads/e9e51e42-8f4e-45de-93ad-b9673a83aab9.png',
      alt: 'Professional Hair Service',
      category: 'services'
    },
    {
      src: '/lovable-uploads/30b48b8a-cc35-4b25-a4d4-e6201c9efcd7.png',
      alt: 'Blacks Barbershop Exterior',
      category: 'storefront'
    }
  ];

  return (
    <section id="gallery" className="py-20 bg-gray-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Our <span className="text-secondary">Gallery</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Take a look at our modern facilities and some of our satisfied customers
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="relative group cursor-pointer overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              onClick={() => setSelectedImage(image.src)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-semibold">View Image</span>
              </div>
            </div>
          ))}
        </div>

        {/* Image Modal */}
        {selectedImage && (
          <div 
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-4xl max-h-full" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-white hover:text-secondary transition-colors duration-200 z-10"
              >
                <X className="h-8 w-8" />
              </button>
              <img
                src={selectedImage}
                alt="Gallery Image"
                className="max-w-full max-h-full object-contain rounded-lg"
              />
            </div>
          </div>
        )}

        <div className="text-center mt-12">
          <p className="text-lg text-gray-600 mb-6">
            Want to see more of our work? Follow us on social media or visit us in person!
          </p>
          <a 
            href="https://wa.me/254745811038?text=Hello! I would like to see more examples of your work."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 bg-secondary text-primary font-semibold rounded-lg hover:bg-secondary/90 transition-colors duration-300"
          >
            Request More Photos
          </a>
        </div>
      </div>
    </section>
  );
};

export default Gallery;