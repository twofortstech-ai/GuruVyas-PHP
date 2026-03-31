import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ArrowRight, Target, Eye, Heart, Users, BookOpen, Award, CheckCircle } from 'lucide-react';
import { 
  FadeInWhenVisible, 
  StaggerContainer, 
  StaggerItem, 
  CounterAnimation,
  ScaleOnHover,
  PageTransition,
  SlideIn
} from '../components/animations/AnimationComponents';
import { ParallaxHero, ParallaxSection, FloatingParallax } from '../components/animations/ParallaxComponents';

const MENTORSHIP_IMG = "https://images.unsplash.com/photo-1758685733907-42e9651721f5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MDZ8MHwxfHNlYXJjaHw0fHx0ZWFjaGVyJTIwbWVudG9yaW5nJTIwc3R1ZGVudCUyMGNsYXNzcm9vbXxlbnwwfHx8fDE3NzQ5NDY0ODh8MA&ixlib=rb-4.1.0&q=85";
const CLASSROOM_IMG = "https://static.prod-images.emergentagent.com/jobs/2cb50441-fd65-4750-887b-4b6f68ffdab7/images/ffa33a4acd97e794445f8fb63d328a93e429eb330cf9084de3d987a38b8552f6.png";

const timeline = [
  { year: "2009", event: "Foundation of Guru Vyas Academy with just 15 students" },
  { year: "2012", event: "Expanded to Junior College coaching for Science & Commerce" },
  { year: "2015", event: "Launched Degree College tutorials for Mumbai University" },
  { year: "2018", event: "Introduced NIOS Support program for flexible education" },
  { year: "2024", event: "5000+ students mentored with consistent academic excellence" },
];

const values = [
  { icon: Target, title: "Discipline", description: "We believe in creating structured learning environments that foster consistent study habits and academic rigor." },
  { icon: Eye, title: "Clarity", description: "Complex concepts are simplified through proven teaching methodologies, ensuring deep understanding over rote memorization." },
  { icon: Award, title: "Results", description: "Our track record speaks for itself - consistent academic excellence and competitive exam success for over 15 years." },
];

export const About = () => {
  return (
    <PageTransition>
      <div data-testid="about-page">
        {/* Hero Section */}
        <section className="relative py-20 sm:py-32 bg-[#F8FAFC] overflow-hidden" data-testid="about-hero">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <SlideIn direction="left">
                <div>
                  <motion.span 
                    className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    About Us
                  </motion.span>
                  <motion.h1 
                    className="text-4xl sm:text-5xl lg:text-6xl tracking-tighter font-black text-[#1A1A1A] leading-tight mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    The Guru-Shishya Model for the Digital Age
                  </motion.h1>
                  <motion.p 
                    className="text-lg font-sans text-[#475569] leading-relaxed mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    At Guru Vyas Academy, we have reimagined the ancient Indian tradition of personalized 
                    mentorship for today's academic challenges. Our approach combines the wisdom of traditional 
                    teaching with modern educational techniques.
                  </motion.p>
                  <motion.p 
                    className="text-lg font-sans text-[#475569] leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    Founded in 2009 by educators passionate about nurturing young minds, we have grown from 
                    a small coaching center in Vashi to one of Navi Mumbai's most trusted academic institutions.
                  </motion.p>
                </div>
              </SlideIn>
              
              <SlideIn direction="right">
                <FloatingParallax direction="down">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="relative overflow-hidden rounded-sm shadow-xl"
                  >
                    <img src={MENTORSHIP_IMG} alt="Teacher mentoring student" className="w-full h-auto" />
                  </motion.div>
                </FloatingParallax>
              </SlideIn>
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="py-20 sm:py-32 bg-white" data-testid="vision-mission">
          <div className="max-w-7xl mx-auto px-6">
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-12" staggerDelay={0.2}>
              <StaggerItem>
                <ScaleOnHover>
                  <Card className="bg-[#005EAA] text-white p-10 sm:p-12 relative overflow-hidden h-full">
                    <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.5 }}>
                      <Eye className="h-12 w-12 mb-6 opacity-80" />
                    </motion.div>
                    <h2 className="text-2xl sm:text-3xl font-sans font-bold mb-4">Our Vision</h2>
                    <p className="text-lg font-sans text-white/90 leading-relaxed">
                      To be the beacon of academic excellence in Navi Mumbai, where every student discovers 
                      their potential and achieves mastery through guided learning and unwavering support.
                    </p>
                  </Card>
                </ScaleOnHover>
              </StaggerItem>

              <StaggerItem>
                <ScaleOnHover>
                  <Card className="bg-white border-2 border-[#005EAA] p-10 sm:p-12 relative overflow-hidden h-full">
                    <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.5 }}>
                      <Target className="h-12 w-12 mb-6 text-[#005EAA]" />
                    </motion.div>
                    <h2 className="text-2xl sm:text-3xl font-sans font-bold text-[#1A1A1A] mb-4">Our Mission</h2>
                    <p className="text-lg font-sans text-[#475569] leading-relaxed">
                      To provide personalized, concept-focused education that builds strong foundations, 
                      develops critical thinking, and prepares students for academic and life success.
                    </p>
                  </Card>
                </ScaleOnHover>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-20 sm:py-32 bg-[#F8FAFC] watermark-bg" data-testid="core-values">
          <div className="relative z-10 max-w-7xl mx-auto px-6">
            <FadeInWhenVisible>
              <div className="text-center mb-16">
                <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">
                  Our Foundation
                </span>
                <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A] mb-4">
                  Core Pillars of Success
                </h2>
                <p className="text-lg font-sans text-[#475569] max-w-2xl mx-auto">
                  Every aspect of our teaching methodology is built upon these fundamental principles.
                </p>
              </div>
            </FadeInWhenVisible>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8" staggerDelay={0.15}>
              {values.map((value) => (
                <StaggerItem key={value.title}>
                  <ScaleOnHover>
                    <Card className="bg-white border border-[#E2E8F0] p-10 text-center card-hover h-full">
                      <motion.div 
                        className="bg-[#005EAA]/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                        whileHover={{ scale: 1.1, rotate: 10 }}
                      >
                        <value.icon className="h-10 w-10 text-[#005EAA]" />
                      </motion.div>
                      <h3 className="text-xl font-sans font-bold text-[#1A1A1A] mb-4">{value.title}</h3>
                      <p className="font-sans text-[#475569]">{value.description}</p>
                    </Card>
                  </ScaleOnHover>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Journey Timeline */}
        <section className="py-20 sm:py-32 bg-white" data-testid="timeline">
          <div className="max-w-4xl mx-auto px-6">
            <FadeInWhenVisible>
              <div className="text-center mb-16">
                <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">
                  Our Journey
                </span>
                <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A]">
                  <CounterAnimation end="15" suffix="+" duration={1.5} /> Years of Excellence
                </h2>
              </div>
            </FadeInWhenVisible>

            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-[#E2E8F0]"></div>

              <div className="space-y-12">
                {timeline.map((item, index) => (
                  <FadeInWhenVisible key={item.year} delay={index * 0.1}>
                    <motion.div 
                      className="relative pl-20"
                      whileHover={{ x: 10 }}
                      transition={{ duration: 0.2 }}
                    >
                      <motion.div 
                        className="absolute left-4 w-8 h-8 bg-[#005EAA] rounded-full flex items-center justify-center"
                        whileHover={{ scale: 1.2 }}
                      >
                        <div className="w-3 h-3 bg-white rounded-full"></div>
                      </motion.div>
                      <div className="bg-[#F8FAFC] p-6 rounded-sm border border-[#E2E8F0] hover:border-[#005EAA]/30 transition-colors">
                        <span className="font-sans font-bold text-[#005EAA] text-lg">{item.year}</span>
                        <p className="font-sans text-[#475569] mt-2">{item.event}</p>
                      </div>
                    </motion.div>
                  </FadeInWhenVisible>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Why Us */}
        <section className="py-20 sm:py-32 bg-[#F8FAFC]" data-testid="why-us">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <SlideIn direction="left">
                <ParallaxSection speed={0.2}>
                  <motion.div whileHover={{ scale: 1.02 }} className="relative overflow-hidden rounded-sm shadow-xl">
                    <img src={CLASSROOM_IMG} alt="Modern classroom" className="w-full h-auto" />
                  </motion.div>
                </ParallaxSection>
              </SlideIn>
              
              <SlideIn direction="right">
                <div>
                  <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">
                    Why Guru Vyas Academy
                  </span>
                  <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A] mb-8">
                    Education That Transforms Lives
                  </h2>

                  <StaggerContainer className="space-y-6" staggerDelay={0.1}>
                    {[
                      "Personalized attention with small batch sizes (max 15 students)",
                      "Expert faculty with 10+ years of teaching experience",
                      "Comprehensive study materials and practice papers",
                      "Regular assessments and progress tracking",
                      "Convenient location opposite Modern College, Vashi",
                      "Flexible timings to accommodate school schedules",
                    ].map((point, index) => (
                      <StaggerItem key={index}>
                        <motion.div 
                          className="flex items-start space-x-4"
                          whileHover={{ x: 5 }}
                        >
                          <motion.div whileHover={{ scale: 1.2, rotate: 360 }} transition={{ duration: 0.3 }}>
                            <CheckCircle className="h-6 w-6 text-[#005EAA] mt-0.5 flex-shrink-0" />
                          </motion.div>
                          <p className="font-sans text-[#475569]">{point}</p>
                        </motion.div>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>

                  <motion.div 
                    className="mt-10"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                  >
                    <Link to="/contact" data-testid="about-contact-btn">
                      <ScaleOnHover>
                        <Button className="bg-[#005EAA] text-white font-sans font-semibold px-8 py-4 rounded-sm hover:bg-[#004B87] btn-glow transition-all duration-300">
                          Get in Touch
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                      </ScaleOnHover>
                    </Link>
                  </motion.div>
                </div>
              </SlideIn>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-[#005EAA]" data-testid="about-cta">
          <FadeInWhenVisible>
            <div className="max-w-4xl mx-auto px-6 text-center">
              <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white mb-6">
                Join the Guru Vyas Family Today
              </h2>
              <p className="text-lg font-sans text-white/90 mb-8">
                Experience the difference that personalized mentorship can make in your academic journey.
              </p>
              <Link to="/contact" data-testid="about-demo-btn">
                <ScaleOnHover>
                  <Button className="bg-white text-[#005EAA] font-sans font-semibold px-8 py-4 rounded-sm hover:bg-gray-100 transition-all duration-300">
                    Book Your Free Demo Class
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
