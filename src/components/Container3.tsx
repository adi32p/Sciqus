import React, { useState } from 'react';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';

const Container3: React.FC = () => {
  const [currentImage, setCurrentImage] = useState(0);
  
  const images = [
    {
      id: 1,
      src: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Workspace Design',
      tag: 'Office'
    },
    {
      id: 2,
      src: 'https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Meeting Room',
      tag: 'Conference'
    },
    {
      id: 3,
      src: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Collaboration Space',
      tag: 'Team'
    },
    {
      id: 4,
      src: 'https://images.pexels.com/photos/3184317/pexels-photo-3184317.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Creative Studio',
      tag: 'Design'
    }
  ];

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden h-full min-h-[300px] lg:min-h-[400px]">
      <div className="relative h-full">
        {/* Container Label */}
        <div className="absolute top-4 left-4 bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium z-20">
          Container 3
        </div>

        {/* Image Display */}
        <div className="relative h-2/3 overflow-hidden">
          <img
            src={images[currentImage].src}
            alt={images[currentImage].title}
            className="w-full h-full object-cover transition-all duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          
          {/* Image Navigation */}
          <button
            onClick={prevImage}
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full transition-colors shadow-lg"
            aria-label="Previous image"
          >
            <HiChevronLeft className="h-5 w-5" />
          </button>
          
          <button
            onClick={nextImage}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full transition-colors shadow-lg"
            aria-label="Next image"
          >
            <HiChevronRight className="h-5 w-5" />
          </button>

          {/* Image Info */}
          <div className="absolute bottom-4 left-4 text-white">
            <span className="inline-block bg-purple-600 px-2 py-1 rounded text-xs font-medium mb-2">
              {images[currentImage].tag}
            </span>
            <h3 className="text-lg font-bold">{images[currentImage].title}</h3>
          </div>
        </div>

        {/* Image Counter and Thumbnails */}
        <div className="h-1/3 p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold text-gray-900">Gallery View</h4>
            <span className="text-sm text-gray-500">
              {currentImage + 1} of {images.length}
            </span>
          </div>
          
          {/* Thumbnail Navigation */}
          <div className="flex gap-2 mt-3 overflow-x-auto">
            {images.map((image, index) => (
              <button
                key={image.id}
                onClick={() => setCurrentImage(index)}
                className={`flex-shrink-0 w-16 h-12 rounded-lg overflow-hidden border-2 transition-all ${
                  index === currentImage 
                    ? 'border-purple-600 ring-2 ring-purple-200' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Container3;