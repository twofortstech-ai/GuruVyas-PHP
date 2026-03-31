import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ArrowRight, Calendar, Clock, User } from 'lucide-react';
import axios from 'axios';
import { 
  FadeInWhenVisible, 
  StaggerContainer, 
  StaggerItem,
  ScaleOnHover,
  PageTransition
} from '../components/animations/AnimationComponents';
import { ImageCardSkeleton } from '../components/animations/SkeletonComponents';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await axios.get(`${API}/blogs`);
        setBlogs(response.data);
      } catch (error) {
        console.error('Error fetching blogs:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  return (
    <PageTransition>
      <div data-testid="blog-page">
        {/* Hero Section */}
        <section className="py-20 sm:py-32 bg-[#005EAA]" data-testid="blog-hero">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <motion.span 
              className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-white/80 mb-4 block"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Blog & Resources
            </motion.span>
            <motion.h1 
              className="text-4xl sm:text-5xl lg:text-6xl tracking-tighter font-black text-white leading-tight mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Educational Insights
            </motion.h1>
            <motion.p 
              className="text-lg font-sans text-white/90 leading-relaxed max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Expert tips, study guides, and educational resources to help students 
              in Vashi and Navi Mumbai excel in their academics.
            </motion.p>
          </div>
        </section>

        {/* Blog Grid */}
        <section className="py-20 sm:py-32 bg-white" data-testid="blog-grid">
          <div className="max-w-7xl mx-auto px-6">
            <FadeInWhenVisible>
              <div className="text-center mb-16">
                <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">
                  Latest Articles
                </span>
                <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A]">
                  Study Tips & Guidance
                </h2>
              </div>
            </FadeInWhenVisible>

            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div 
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {[1, 2, 3].map((i) => (
                    <ImageCardSkeleton key={i} />
                  ))}
                </motion.div>
              ) : (
                <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" staggerDelay={0.15}>
                  {blogs.map((blog, index) => (
                    <StaggerItem key={blog.id}>
                      <motion.div
                        whileHover={{ y: -10 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Card 
                          className="bg-white border border-[#E2E8F0] overflow-hidden group hover:shadow-xl hover:border-[#005EAA]/30 transition-all duration-300"
                          data-testid={`blog-card-${index}`}
                        >
                          <div className="relative h-48 overflow-hidden">
                            <motion.img 
                              src={blog.image_url} 
                              alt={blog.title}
                              className="w-full h-full object-cover"
                              whileHover={{ scale: 1.1 }}
                              transition={{ duration: 0.5 }}
                            />
                            <motion.div 
                              className="absolute top-4 left-4"
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.2 }}
                            >
                              <span className="bg-[#005EAA] text-white text-xs font-sans font-bold px-3 py-1 rounded-sm">
                                {blog.category}
                              </span>
                            </motion.div>
                          </div>
                          
                          <div className="p-6">
                            <div className="flex items-center space-x-4 text-sm text-[#475569] mb-3">
                              <span className="flex items-center space-x-1">
                                <Calendar className="h-4 w-4" />
                                <span className="font-sans">{blog.created_at}</span>
                              </span>
                              <span className="flex items-center space-x-1">
                                <Clock className="h-4 w-4" />
                                <span className="font-sans">{blog.read_time}</span>
                              </span>
                            </div>
                            
                            <h3 className="text-xl font-sans font-bold text-[#1A1A1A] mb-3 group-hover:text-[#005EAA] transition-colors">
                              {blog.title}
                            </h3>
                            
                            <p className="font-sans text-[#475569] mb-4 line-clamp-2">
                              {blog.excerpt}
                            </p>
                            
                            <div className="flex items-center justify-between">
                              <span className="flex items-center space-x-2 text-sm text-[#475569]">
                                <User className="h-4 w-4" />
                                <span className="font-sans">{blog.author}</span>
                              </span>
                              <motion.span 
                                className="text-[#005EAA] font-sans font-medium text-sm flex items-center space-x-1"
                                whileHover={{ x: 5 }}
                              >
                                <span>Read More</span>
                                <ArrowRight className="h-4 w-4" />
                              </motion.span>
                            </div>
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

        {/* Resources Section */}
        <section className="py-20 sm:py-32 bg-[#F8FAFC]" data-testid="resources-section">
          <div className="max-w-7xl mx-auto px-6">
            <FadeInWhenVisible>
              <div className="text-center mb-16">
                <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">
                  Free Resources
                </span>
                <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A]">
                  Download Study Materials
                </h2>
              </div>
            </FadeInWhenVisible>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8" staggerDelay={0.15}>
              {[
                { title: "10th Board Exam Guide", desc: "Complete preparation guide for CBSE/ICSE 10th boards", type: "PDF Guide" },
                { title: "Science Stream Roadmap", desc: "Career guidance for Science stream students", type: "Career Guide" },
                { title: "Commerce Subject Tips", desc: "Study tips for Accounts, Economics & more", type: "Study Tips" },
              ].map((resource, index) => (
                <StaggerItem key={index}>
                  <ScaleOnHover>
                    <Card className="bg-white border border-[#E2E8F0] p-6 card-hover h-full">
                      <motion.span 
                        className="inline-block bg-[#005EAA]/10 text-[#005EAA] text-xs font-sans font-bold px-3 py-1 rounded-sm mb-4"
                        whileHover={{ scale: 1.05 }}
                      >
                        {resource.type}
                      </motion.span>
                      <h3 className="text-lg font-sans font-bold text-[#1A1A1A] mb-2">{resource.title}</h3>
                      <p className="font-sans text-[#475569] text-sm mb-4">{resource.desc}</p>
                      <Button variant="outline" className="w-full border-[#005EAA] text-[#005EAA] hover:bg-[#005EAA] hover:text-white">
                        Coming Soon
                      </Button>
                    </Card>
                  </ScaleOnHover>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-20 bg-[#1A1A1A]" data-testid="newsletter-section">
          <FadeInWhenVisible>
            <div className="max-w-4xl mx-auto px-6 text-center">
              <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white mb-6">
                Stay Updated with Study Tips
              </h2>
              <p className="text-lg font-sans text-gray-300 mb-8">
                Get weekly study tips, exam strategies, and educational resources delivered to your inbox.
              </p>
              <Link to="/contact" data-testid="blog-contact-btn">
                <ScaleOnHover>
                  <Button className="bg-[#005EAA] text-white font-sans font-semibold px-8 py-4 rounded-sm hover:bg-[#004B87] btn-glow transition-all duration-300">
                    Subscribe Now
                  </Button>
                </ScaleOnHover>
              </Link>
            </div>
          </FadeInWhenVisible>
        </section>
      </div>
    </PageTransition>
  );
};
