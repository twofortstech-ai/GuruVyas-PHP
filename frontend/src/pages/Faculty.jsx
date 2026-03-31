import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '../components/ui/card';
import axios from 'axios';
import { 
  FadeInWhenVisible, 
  StaggerContainer, 
  StaggerItem,
  PageTransition
} from '../components/animations/AnimationComponents';
import { ProfileSkeleton } from '../components/animations/SkeletonComponents';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export const Faculty = () => {
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFaculty = async () => {
      try {
        const response = await axios.get(`${API}/faculty`);
        setFaculty(response.data);
      } catch (error) {
        console.error('Error fetching faculty:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchFaculty();
  }, []);

  return (
    <PageTransition>
      <div data-testid="faculty-page">
        {/* Hero Section */}
        <section className="py-20 sm:py-32 bg-[#005EAA]" data-testid="faculty-hero">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <motion.span 
              className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-white/80 mb-4 block"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Our Team
            </motion.span>
            <motion.h1 
              className="text-4xl sm:text-5xl lg:text-6xl tracking-tighter font-black text-white leading-tight mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Meet Our Mentors
            </motion.h1>
            <motion.p 
              className="text-lg font-sans text-white/90 leading-relaxed max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Our faculty comprises experienced educators who are passionate about nurturing 
              young minds and helping students achieve their academic goals.
            </motion.p>
          </div>
        </section>

        {/* Faculty Grid */}
        <section className="py-20 sm:py-32 bg-white" data-testid="faculty-grid">
          <div className="max-w-7xl mx-auto px-6">
            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div 
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <ProfileSkeleton key={i} />
                  ))}
                </motion.div>
              ) : (
                <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" staggerDelay={0.1}>
                  {faculty.map((member, index) => (
                    <StaggerItem key={member.id}>
                      <motion.div
                        whileHover={{ y: -10 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Card 
                          className="bg-[#F8FAFC] border border-[#E2E8F0] p-8 text-center hover:shadow-xl hover:border-[#005EAA]/30 transition-all duration-300"
                          data-testid={`faculty-card-${index}`}
                        >
                          <motion.div 
                            className="relative mb-6"
                            whileHover={{ scale: 1.05 }}
                          >
                            <img 
                              src={member.image_url} 
                              alt={member.name}
                              className="w-32 h-32 rounded-full object-cover mx-auto border-4 border-[#005EAA]/20"
                            />
                            <motion.div 
                              className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-[#005EAA] text-white px-4 py-1 rounded-full text-xs font-sans font-bold"
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ delay: 0.2 + index * 0.1, type: 'spring' }}
                            >
                              {member.experience}
                            </motion.div>
                          </motion.div>
                          
                          <h3 className="text-xl font-sans font-bold text-[#1A1A1A] mb-1">
                            {member.name}
                          </h3>
                          <p className="text-sm font-sans font-medium text-[#005EAA] mb-3">
                            {member.designation}
                          </p>
                          
                          <div className="border-t border-[#E2E8F0] pt-4 mt-4">
                            <p className="font-sans text-[#475569] text-sm mb-2">
                              <strong className="text-[#1A1A1A]">Specialization:</strong><br />
                              {member.specialization}
                            </p>
                            <p className="font-sans text-[#475569] text-sm">
                              <strong className="text-[#1A1A1A]">Education:</strong><br />
                              {member.education}
                            </p>
                          </div>
                        </Card>
                      </motion.div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* Stats */}
        <section className="py-20 bg-[#F8FAFC]" data-testid="faculty-stats">
          <div className="max-w-7xl mx-auto px-6">
            <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-8" staggerDelay={0.1}>
              {[
                { number: "6+", label: "Expert Faculty" },
                { number: "10+", label: "Avg. Years Experience" },
                { number: "15+", label: "Subjects Covered" },
                { number: "5000+", label: "Students Mentored" },
              ].map((stat, index) => (
                <StaggerItem key={stat.label}>
                  <motion.div 
                    className="text-center"
                    whileHover={{ scale: 1.05 }}
                  >
                    <motion.div 
                      className="text-4xl font-sans font-black text-[#005EAA] mb-2"
                      initial={{ opacity: 0, scale: 0.5 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1, type: 'spring' }}
                    >
                      {stat.number}
                    </motion.div>
                    <div className="font-sans text-sm font-medium text-[#475569] uppercase tracking-wide">
                      {stat.label}
                    </div>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-[#1A1A1A]" data-testid="faculty-cta">
          <FadeInWhenVisible>
            <div className="max-w-4xl mx-auto px-6 text-center">
              <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white mb-6">
                Learn from the Best
              </h2>
              <p className="text-lg font-sans text-gray-300 mb-8">
                Our experienced faculty is ready to guide you towards academic excellence. 
                Book a free demo class to experience our teaching methodology.
              </p>
              <motion.a 
                href="/contact" 
                data-testid="faculty-contact-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <button className="bg-[#005EAA] text-white font-sans font-semibold px-8 py-4 rounded-sm hover:bg-[#004B87] btn-glow transition-all duration-300">
                  Book Free Demo Class
                </button>
              </motion.a>
            </div>
          </FadeInWhenVisible>
        </section>
      </div>
    </PageTransition>
  );
};
