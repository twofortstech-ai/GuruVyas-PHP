import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ArrowRight, BookOpen, Users, Award, GraduationCap, Clock, CheckCircle, Target, Lightbulb } from 'lucide-react';
import { Testimonials } from '../components/Testimonials';
import { 
  FadeInWhenVisible, 
  StaggerContainer, 
  StaggerItem, 
  CounterAnimation,
  ScaleOnHover,
  PageTransition,
  SlideIn,
  BounceIcon
} from '../components/animations/AnimationComponents';

const HERO_BG = "https://static.prod-images.emergentagent.com/jobs/2cb50441-fd65-4750-887b-4b6f68ffdab7/images/ffa33a4acd97e794445f8fb63d328a93e429eb330cf9084de3d987a38b8552f6.png";
const STUDENTS_IMG = "https://images.pexels.com/photos/18012463/pexels-photo-18012463.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";
const ACADEMIC_ICONS = "https://static.prod-images.emergentagent.com/jobs/2cb50441-fd65-4750-887b-4b6f68ffdab7/images/d1e1b22d5e38a5cec4599b16caacb2b9617b38e50e1b3dcdb9908c35527558a4.png";

const stats = [
  { number: "15", suffix: "+", label: "Years Excellence", icon: Clock },
  { number: "5000", suffix: "+", label: "Students Mentored", icon: Users },
  { number: "100", suffix: "%", label: "Concept Clarity", icon: Target },
];

const programs = [
  { 
    title: "School (VII-X)", 
    description: "Strong foundation in Maths, Science & English for CBSE/ICSE boards",
    path: "/school",
    icon: BookOpen
  },
  { 
    title: "Jr. College - Science", 
    description: "Physics, Chemistry, Biology, Mathematics for HSC & entrance prep",
    path: "/junior-college-science",
    icon: GraduationCap
  },
  { 
    title: "Jr. College - Commerce", 
    description: "Accounts, OC, SP, Economics with practical application focus",
    path: "/junior-college-commerce",
    icon: Award
  },
  { 
    title: "Degree College", 
    description: "B.Com & B.Sc tutorials for Mumbai University curriculum",
    path: "/degree-college",
    icon: Lightbulb
  },
];

const pillars = [
  { title: "Discipline", description: "Structured learning environment that builds consistent study habits" },
  { title: "Clarity", description: "Complex concepts simplified through proven teaching methodologies" },
  { title: "Results", description: "Track record of academic excellence and competitive exam success" },
];

export const Home = () => {
  return (
    <PageTransition>
      <div data-testid="home-page">
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center overflow-hidden" data-testid="hero-section">
          <div className="absolute inset-0 z-0">
            <motion.img 
              src={HERO_BG} 
              alt="Modern classroom" 
              className="w-full h-full object-cover"
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
            />
            <div className="absolute inset-0 hero-gradient"></div>
          </div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 sm:py-32">
            <div className="max-w-3xl">
              <motion.span 
                className="inline-block font-sans text-sm tracking-[0.2em] uppercase font-bold text-white/80 mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Best Coaching Classes in Vashi, Navi Mumbai
              </motion.span>
              
              <motion.h1 
                className="text-5xl sm:text-6xl lg:text-7xl tracking-tighter font-black text-white leading-tight mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
              >
                Mastery Begins Here
              </motion.h1>
              
              <motion.p 
                className="text-lg sm:text-xl font-sans text-white/90 leading-relaxed mb-10"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.6 }}
              >
                Vashi's Premier Tutorial for Schooling, Junior College, and Degree Excellence. 
                Where the traditional Guru-Shishya bond meets modern academic excellence.
              </motion.p>
              
              <motion.div 
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.8 }}
              >
                <Link to="/contact" data-testid="hero-demo-btn">
                  <ScaleOnHover>
                    <Button className="bg-white text-[#005EAA] font-sans font-semibold px-8 py-6 rounded-sm hover:bg-gray-100 btn-glow transition-all duration-300 text-lg">
                      Book a Free Demo Class
                    </Button>
                  </ScaleOnHover>
                </Link>
                <Link to="/school" data-testid="hero-courses-btn">
                  <ScaleOnHover>
                    <Button variant="outline" className="bg-transparent text-white font-sans font-semibold border-2 border-white px-8 py-6 rounded-sm hover:bg-white hover:text-[#005EAA] transition-all duration-300 text-lg">
                      View Courses
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </ScaleOnHover>
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Trust Bar */}
        <section className="bg-[#F8FAFC] py-8 border-y border-[#E2E8F0]" data-testid="trust-bar">
          <div className="max-w-7xl mx-auto px-6">
            <FadeInWhenVisible>
              <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-16">
                {["CBSE", "ICSE", "MSBSHSE", "Mumbai University", "NIOS"].map((board, index) => (
                  <motion.div 
                    key={board}
                    className="flex items-center space-x-3 opacity-70 hover:opacity-100 transition-opacity"
                    whileHover={{ scale: 1.1 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 0.7, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <span className="font-sans font-bold text-[#1A1A1A] text-lg">{board}</span>
                  </motion.div>
                ))}
              </div>
            </FadeInWhenVisible>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-white" data-testid="stats-section">
          <div className="max-w-7xl mx-auto px-6">
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8" staggerDelay={0.2}>
              {stats.map((stat, index) => (
                <StaggerItem key={stat.label}>
                  <div className="text-center p-8">
                    <BounceIcon>
                      <stat.icon className="h-12 w-12 text-[#005EAA] mx-auto mb-4" />
                    </BounceIcon>
                    <div className="text-5xl sm:text-6xl font-sans font-black text-[#005EAA] mb-2">
                      <CounterAnimation end={stat.number} suffix={stat.suffix} duration={2} />
                    </div>
                    <div className="font-sans font-medium text-[#475569] uppercase tracking-wide">
                      {stat.label}
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Programs Section */}
        <section className="py-20 sm:py-32 bg-[#F8FAFC] watermark-bg" data-testid="programs-section">
          <div className="relative z-10 max-w-7xl mx-auto px-6">
            <FadeInWhenVisible>
              <div className="text-center mb-16">
                <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">
                  Our Programs
                </span>
                <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A] mb-4">
                  Comprehensive Academic Excellence
                </h2>
                <p className="text-lg font-sans text-[#475569] max-w-2xl mx-auto">
                  From school foundations to degree specializations, we guide students at every academic milestone.
                </p>
              </div>
            </FadeInWhenVisible>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8" staggerDelay={0.15}>
              {programs.map((program, index) => (
                <StaggerItem key={program.title}>
                  <Link to={program.path} data-testid={`program-card-${index}`}>
                    <ScaleOnHover scale={1.03}>
                      <Card className="bg-white border border-[#E2E8F0] p-8 relative overflow-hidden group hover:border-[#005EAA]/30 card-hover h-full">
                        <div className="flex items-start space-x-4">
                          <motion.div 
                            className="bg-[#005EAA]/10 p-3 rounded-sm"
                            whileHover={{ rotate: [0, -10, 10, 0] }}
                            transition={{ duration: 0.5 }}
                          >
                            <program.icon className="h-8 w-8 text-[#005EAA]" />
                          </motion.div>
                          <div className="flex-1">
                            <h3 className="text-xl font-sans font-bold text-[#1A1A1A] mb-2 group-hover:text-[#005EAA] transition-colors">
                              {program.title}
                            </h3>
                            <p className="font-sans text-[#475569]">
                              {program.description}
                            </p>
                          </div>
                          <motion.div
                            initial={{ x: -10, opacity: 0 }}
                            whileHover={{ x: 0, opacity: 1 }}
                          >
                            <ArrowRight className="h-5 w-5 text-[#005EAA] opacity-0 group-hover:opacity-100 transition-opacity" />
                          </motion.div>
                        </div>
                      </Card>
                    </ScaleOnHover>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 sm:py-32 bg-white" data-testid="why-choose-section">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <SlideIn direction="left">
                <div>
                  <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">
                    Why Choose Us
                  </span>
                  <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A] mb-6">
                    The Core Pillars of Success
                  </h2>
                  <p className="text-lg font-sans text-[#475569] mb-8">
                    Our teaching methodology is built on three fundamental pillars that have consistently 
                    produced outstanding results for over 15 years.
                  </p>

                  <StaggerContainer className="space-y-6" staggerDelay={0.15}>
                    {pillars.map((pillar) => (
                      <StaggerItem key={pillar.title}>
                        <div className="flex items-start space-x-4">
                          <motion.div whileHover={{ scale: 1.2, rotate: 360 }} transition={{ duration: 0.3 }}>
                            <CheckCircle className="h-6 w-6 text-[#005EAA] mt-1 flex-shrink-0" />
                          </motion.div>
                          <div>
                            <h4 className="font-sans font-bold text-[#1A1A1A] mb-1">{pillar.title}</h4>
                            <p className="font-sans text-[#475569]">{pillar.description}</p>
                          </div>
                        </div>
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
                    <Link to="/about" data-testid="learn-more-btn">
                      <ScaleOnHover>
                        <Button className="bg-[#005EAA] text-white font-sans font-semibold px-8 py-4 rounded-sm hover:bg-[#004B87] btn-glow transition-all duration-300">
                          Learn More About Us
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                      </ScaleOnHover>
                    </Link>
                  </motion.div>
                </div>
              </SlideIn>

              <SlideIn direction="right">
                <div className="relative">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden rounded-sm shadow-xl"
                  >
                    <img 
                      src={STUDENTS_IMG} 
                      alt="Students studying" 
                      className="w-full h-auto"
                    />
                  </motion.div>
                  <motion.div 
                    className="absolute -bottom-6 -left-6 bg-[#005EAA] text-white p-6 rounded-sm shadow-lg"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, type: 'spring' }}
                  >
                    <div className="text-3xl font-sans font-black">
                      <CounterAnimation end="15" suffix="+" duration={1.5} />
                    </div>
                    <div className="font-sans text-sm">Years of Excellence</div>
                  </motion.div>
                </div>
              </SlideIn>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-20 sm:py-32 bg-[#F8FAFC]" data-testid="features-section">
          <div className="max-w-7xl mx-auto px-6">
            <FadeInWhenVisible>
              <div className="text-center mb-16">
                <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">
                  What Sets Us Apart
                </span>
                <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A]">
                  The Guru Vyas Advantage
                </h2>
              </div>
            </FadeInWhenVisible>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" staggerDelay={0.1}>
              {[
                { title: "Small Batch Size", desc: "Maximum 15 students per batch for personalized attention", icon: Users },
                { title: "Expert Faculty", desc: "Teachers with 10+ years of specialized subject expertise", icon: Award },
                { title: "Concept Clarity", desc: "Focus on understanding fundamentals, not rote learning", icon: Lightbulb },
                { title: "Regular Assessments", desc: "Weekly tests and progress tracking for continuous improvement", icon: Target },
                { title: "Study Materials", desc: "Comprehensive notes and practice papers included", icon: BookOpen },
                { title: "Doubt Sessions", desc: "Dedicated time for clearing doubts and revision", icon: Clock },
              ].map((feature, index) => (
                <StaggerItem key={feature.title}>
                  <ScaleOnHover>
                    <Card className="bg-white border border-[#E2E8F0] p-8 card-hover h-full">
                      <BounceIcon>
                        <feature.icon className="h-10 w-10 text-[#005EAA] mb-4" />
                      </BounceIcon>
                      <h3 className="font-sans font-bold text-[#1A1A1A] text-lg mb-2">{feature.title}</h3>
                      <p className="font-sans text-[#475569]">{feature.desc}</p>
                    </Card>
                  </ScaleOnHover>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Testimonials Section */}
        <Testimonials />

        {/* CTA Section */}
        <section className="py-20 sm:py-32 bg-[#1A1A1A] relative overflow-hidden" data-testid="cta-section">
          <div className="absolute inset-0 opacity-10">
            <img src={ACADEMIC_ICONS} alt="" className="w-full h-full object-cover" />
          </div>
          <FadeInWhenVisible>
            <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl tracking-tight font-bold text-white mb-6">
                Ready to Begin Your Journey to Excellence?
              </h2>
              <p className="text-lg font-sans text-gray-300 mb-10 max-w-2xl mx-auto">
                Join thousands of successful students who have transformed their academic careers 
                with Guru Vyas Academy. Book your free demo class today.
              </p>
              <motion.div 
                className="flex flex-col sm:flex-row justify-center gap-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <Link to="/contact" data-testid="cta-demo-btn">
                  <ScaleOnHover>
                    <Button className="bg-[#005EAA] text-white font-sans font-semibold px-8 py-6 rounded-sm hover:bg-[#004B87] btn-glow transition-all duration-300 text-lg">
                      Book Free Demo Class
                    </Button>
                  </ScaleOnHover>
                </Link>
                <a href="tel:+918779606667" data-testid="cta-call-btn">
                  <ScaleOnHover>
                    <Button variant="outline" className="bg-transparent text-white font-sans font-semibold border-2 border-white px-8 py-6 rounded-sm hover:bg-white hover:text-[#1A1A1A] transition-all duration-300 text-lg">
                      Call: +91 8779606667
                    </Button>
                  </ScaleOnHover>
                </a>
              </motion.div>
            </div>
          </FadeInWhenVisible>
        </section>
      </div>
    </PageTransition>
  );
};
