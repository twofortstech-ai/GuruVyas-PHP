import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export const Testimonials = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const response = await axios.get(`${API}/testimonials`);
        setTestimonials(response.data);
      } catch (error) {
        console.error('Error fetching testimonials:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchTestimonials();
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % Math.max(1, testimonials.length - 2));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + Math.max(1, testimonials.length - 2)) % Math.max(1, testimonials.length - 2));
  };

  const visibleTestimonials = testimonials.slice(currentIndex, currentIndex + 3);

  if (loading) {
    return (
      <section className="py-20 sm:py-32 bg-[#F8FAFC]" data-testid="testimonials-loading">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">
              Student Testimonials
            </span>
            <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A]">
              What Our Students Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="bg-white border border-[#E2E8F0] p-6 animate-pulse">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-14 h-14 rounded-full bg-gray-200"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-16"></div>
                  </div>
                </div>
                <div className="h-20 bg-gray-200 rounded"></div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 sm:py-32 bg-[#F8FAFC]" data-testid="testimonials-section">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">
            Student Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A] mb-4">
            What Our Students Say
          </h2>
          <p className="text-lg font-serif text-[#475569] max-w-2xl mx-auto">
            Hear from our students about their journey to academic excellence with Guru Vyas Academy.
          </p>
        </div>

        <div className="relative">
          {/* Navigation Buttons */}
          {testimonials.length > 3 && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-white border border-[#E2E8F0] rounded-full p-2 shadow-md hover:bg-[#F8FAFC] transition-colors hidden md:block"
                data-testid="testimonial-prev"
              >
                <ChevronLeft className="h-6 w-6 text-[#005EAA]" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-white border border-[#E2E8F0] rounded-full p-2 shadow-md hover:bg-[#F8FAFC] transition-colors hidden md:block"
                data-testid="testimonial-next"
              >
                <ChevronRight className="h-6 w-6 text-[#005EAA]" />
              </button>
            </>
          )}

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(visibleTestimonials.length > 0 ? visibleTestimonials : testimonials.slice(0, 3)).map((testimonial, index) => (
              <Card 
                key={testimonial.id} 
                className="bg-white border border-[#E2E8F0] p-6 sm:p-8 relative overflow-hidden card-hover"
                data-testid={`testimonial-card-${index}`}
              >
                {/* Quote Icon */}
                <Quote className="absolute top-4 right-4 h-8 w-8 text-[#005EAA]/10" />
                
                {/* Rating */}
                <div className="flex space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="font-serif text-[#475569] mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="flex items-center space-x-4">
                  <img 
                    src={testimonial.image_url} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-[#005EAA]/20"
                  />
                  <div>
                    <p className="font-sans font-bold text-[#1A1A1A]">{testimonial.name}</p>
                    <p className="font-sans text-sm text-[#005EAA]">{testimonial.grade}</p>
                    <p className="font-sans text-xs text-[#475569]">Batch of {testimonial.year}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Dots Indicator */}
          {testimonials.length > 3 && (
            <div className="flex justify-center space-x-2 mt-8">
              {[...Array(Math.max(1, testimonials.length - 2))].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    i === currentIndex ? 'bg-[#005EAA]' : 'bg-[#E2E8F0]'
                  }`}
                  data-testid={`testimonial-dot-${i}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
