import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from './ui/card';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { FadeInWhenVisible, StaggerContainer, StaggerItem } from './animations/AnimationComponents';

// Static testimonials data
const testimonials = [
  {
    id: "1",
    name: "Priya Sharma",
    grade: "Class X - CBSE",
    image_url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    rating: 5,
    text: "Guru Vyas Academy transformed my understanding of Mathematics. I scored 95% in my boards thanks to the amazing faculty and their concept-focused teaching.",
    year: "2024"
  },
  {
    id: "2",
    name: "Rahul Deshmukh",
    grade: "Class XII - Science",
    image_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    rating: 5,
    text: "The Physics and Chemistry coaching here is exceptional. The teachers made complex topics simple and helped me crack JEE with a great score.",
    year: "2023"
  },
  {
    id: "3",
    name: "Ananya Kulkarni",
    grade: "B.Com - TY",
    image_url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
    rating: 5,
    text: "As a working student, I struggled with Accounts. The simplified notes and flexible timings at Guru Vyas Academy helped me excel in my degree exams.",
    year: "2024"
  },
  {
    id: "4",
    name: "Vikram Patil",
    grade: "NIOS - 12th",
    image_url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
    rating: 5,
    text: "I had dropped out of regular school, but NIOS support at Guru Vyas gave me a second chance. Now I'm pursuing B.Sc with confidence!",
    year: "2023"
  },
  {
    id: "5",
    name: "Sneha Joshi",
    grade: "Class XI - Commerce",
    image_url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop",
    rating: 5,
    text: "The commerce faculty here explains concepts with real-world examples. My understanding of Economics and Accounts improved dramatically.",
    year: "2024"
  },
  {
    id: "6",
    name: "Arjun Mehta",
    grade: "Class IX - ICSE",
    image_url: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop",
    rating: 5,
    text: "Small batch sizes mean teachers know each student personally. My weak areas got special attention and my grades improved significantly.",
    year: "2024"
  }
];

export const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % Math.max(1, testimonials.length - 2));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + Math.max(1, testimonials.length - 2)) % Math.max(1, testimonials.length - 2));
  };

  const visibleTestimonials = testimonials.slice(currentIndex, currentIndex + 3);

  return (
    <section className="py-20 sm:py-32 bg-[#F8FAFC]" data-testid="testimonials-section">
      <div className="max-w-7xl mx-auto px-6">
        <FadeInWhenVisible>
          <div className="text-center mb-16">
            <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">
              Student Testimonials
            </span>
            <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A] mb-4">
              What Our Students Say
            </h2>
            <p className="text-lg font-sans text-[#475569] max-w-2xl mx-auto">
              Hear from our students about their journey to academic excellence with Guru Vyas Academy.
            </p>
          </div>
        </FadeInWhenVisible>

        <div className="relative">
          {/* Navigation Buttons */}
          {testimonials.length > 3 && (
            <>
              <motion.button
                onClick={prevSlide}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-white border border-[#E2E8F0] rounded-full p-2 shadow-md hover:bg-[#F8FAFC] transition-colors hidden md:block"
                data-testid="testimonial-prev"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <ChevronLeft className="h-6 w-6 text-[#005EAA]" />
              </motion.button>
              <motion.button
                onClick={nextSlide}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-white border border-[#E2E8F0] rounded-full p-2 shadow-md hover:bg-[#F8FAFC] transition-colors hidden md:block"
                data-testid="testimonial-next"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <ChevronRight className="h-6 w-6 text-[#005EAA]" />
              </motion.button>
            </>
          )}

          {/* Testimonials Grid */}
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6" staggerDelay={0.15}>
            <AnimatePresence mode="wait">
              {(visibleTestimonials.length > 0 ? visibleTestimonials : testimonials.slice(0, 3)).map((testimonial, index) => (
                <StaggerItem key={testimonial.id}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                    whileHover={{ y: -8, transition: { duration: 0.2 } }}
                  >
                    <Card 
                      className="bg-white border border-[#E2E8F0] p-6 sm:p-8 relative overflow-hidden h-full hover:border-[#005EAA]/30 hover:shadow-xl transition-all duration-300"
                      data-testid={`testimonial-card-${index}`}
                    >
                      {/* Quote Icon */}
                      <motion.div
                        initial={{ rotate: 0 }}
                        whileHover={{ rotate: 15, scale: 1.1 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Quote className="absolute top-4 right-4 h-8 w-8 text-[#005EAA]/10" />
                      </motion.div>
                      
                      {/* Rating */}
                      <div className="flex space-x-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1, type: 'spring' }}
                          >
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          </motion.div>
                        ))}
                      </div>

                      {/* Testimonial Text */}
                      <p className="font-sans text-[#475569] mb-6 leading-relaxed">
                        "{testimonial.text}"
                      </p>

                      {/* Author */}
                      <div className="flex items-center space-x-4">
                        <motion.img 
                          src={testimonial.image_url} 
                          alt={testimonial.name}
                          className="w-12 h-12 rounded-full object-cover border-2 border-[#005EAA]/20"
                          whileHover={{ scale: 1.1, borderColor: '#005EAA' }}
                          transition={{ duration: 0.2 }}
                        />
                        <div>
                          <p className="font-sans font-bold text-[#1A1A1A]">{testimonial.name}</p>
                          <p className="font-sans text-sm text-[#005EAA]">{testimonial.grade}</p>
                          <p className="font-sans text-xs text-[#475569]">Batch of {testimonial.year}</p>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                </StaggerItem>
              ))}
            </AnimatePresence>
          </StaggerContainer>

          {/* Dots Indicator */}
          {testimonials.length > 3 && (
            <div className="flex justify-center space-x-2 mt-8">
              {[...Array(Math.max(1, testimonials.length - 2))].map((_, i) => (
                <motion.button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    i === currentIndex ? 'bg-[#005EAA]' : 'bg-[#E2E8F0]'
                  }`}
                  data-testid={`testimonial-dot-${i}`}
                  whileHover={{ scale: 1.5 }}
                  whileTap={{ scale: 0.9 }}
                  animate={{ 
                    scale: i === currentIndex ? 1.2 : 1,
                    backgroundColor: i === currentIndex ? '#005EAA' : '#E2E8F0'
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
