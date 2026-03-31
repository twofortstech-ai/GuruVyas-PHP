import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { CheckCircle, BookOpen, FileText, Calendar, Users, Award, HelpCircle, Clock, GraduationCap } from 'lucide-react';
import { FadeInWhenVisible, StaggerContainer, StaggerItem, CounterAnimation, ScaleOnHover, PageTransition, SlideIn } from '../components/animations/AnimationComponents';

const services = [
  { icon: FileText, title: "Registration Guidance", description: "Complete assistance with NIOS registration process, document verification, and admission support." },
  { icon: BookOpen, title: "TMA (Assignments)", description: "Expert help with Tutor Marked Assignments - understanding requirements, research, and completion." },
  { icon: Calendar, title: "Exam Preparation", description: "Comprehensive coaching for NIOS exams with study materials, practice tests, and revision sessions." },
  { icon: HelpCircle, title: "Subject Selection", description: "Guidance on choosing the right subjects based on career goals and academic strengths." },
];

const benefits = ["Flexible study timings to suit working students", "No age limit for enrollment", "Transfer of credits from previous boards", "Study at your own pace", "Recognized by all universities and employers", "Multiple exam attempts allowed"];
const eligibility = [{ level: "Secondary (10th)", requirement: "Passed Class 8th or equivalent" }, { level: "Senior Secondary (12th)", requirement: "Passed 10th from any recognized board" }];

export const NIOS = () => {
  return (
    <PageTransition>
      <div data-testid="nios-page">
        <section className="relative py-20 sm:py-32 bg-[#005EAA]" data-testid="nios-hero">
          <div className="max-w-7xl mx-auto px-6">
            <SlideIn direction="left">
              <div className="max-w-3xl">
                <motion.span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-white/80 mb-4 block" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>NIOS Support</motion.span>
                <motion.h1 className="text-4xl sm:text-5xl lg:text-6xl tracking-tighter font-black text-white leading-tight mb-6" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>National Institute of Open Schooling</motion.h1>
                <motion.p className="text-lg font-sans text-white/90 leading-relaxed mb-6" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>Flexible education for students who need an alternative path to academic success. Complete guidance from registration to exam preparation.</motion.p>
                <motion.div className="flex flex-wrap gap-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                  {["Secondary (10th)", "Senior Secondary (12th)", "Flexible Learning"].map((item) => (<motion.div key={item} className="bg-white/10 backdrop-blur px-4 py-2 rounded-sm" whileHover={{ scale: 1.05 }}><span className="font-sans font-bold text-white">{item}</span></motion.div>))}
                </motion.div>
              </div>
            </SlideIn>
          </div>
        </section>

        <section className="py-20 sm:py-32 bg-white" data-testid="what-is-nios">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <SlideIn direction="left">
                <div>
                  <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">What is NIOS?</span>
                  <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A] mb-6">Your Second Chance at Education</h2>
                  <p className="text-lg font-sans text-[#475569] leading-relaxed mb-6">The National Institute of Open Schooling (NIOS) is the largest open schooling system in the world, providing opportunities to continue education for those who missed regular schooling.</p>
                  <StaggerContainer className="space-y-4" staggerDelay={0.08}>
                    {benefits.map((benefit, index) => (
                      <StaggerItem key={index}><motion.div className="flex items-center space-x-3" whileHover={{ x: 5 }}><motion.div whileHover={{ scale: 1.2 }}><CheckCircle className="h-5 w-5 text-[#005EAA] flex-shrink-0" /></motion.div><span className="font-sans text-[#475569]">{benefit}</span></motion.div></StaggerItem>
                    ))}
                  </StaggerContainer>
                </div>
              </SlideIn>
              <SlideIn direction="right">
                <StaggerContainer className="grid grid-cols-2 gap-6" staggerDelay={0.1}>
                  {[{ icon: GraduationCap, number: "10th", label: "Secondary", primary: true }, { icon: Award, number: "12th", label: "Sr. Secondary", primary: false }, { icon: Clock, number: "Flexible", label: "Timings", primary: false }, { icon: Users, number: "All Ages", label: "Welcome", primary: true }].map((stat) => (
                    <StaggerItem key={stat.label}><ScaleOnHover><Card className={`p-8 text-center ${stat.primary ? 'bg-[#005EAA] text-white' : 'bg-[#F8FAFC] border border-[#E2E8F0]'}`}><stat.icon className={`h-10 w-10 mx-auto mb-4 ${stat.primary ? 'opacity-80' : 'text-[#005EAA]'}`} /><div className={`text-3xl font-sans font-black mb-2 ${stat.primary ? '' : 'text-[#005EAA]'}`}>{stat.number}</div><div className={`font-sans text-sm ${stat.primary ? '' : 'text-[#475569]'}`}>{stat.label}</div></Card></ScaleOnHover></StaggerItem>
                  ))}
                </StaggerContainer>
              </SlideIn>
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-32 bg-[#F8FAFC]" data-testid="nios-services">
          <div className="max-w-7xl mx-auto px-6">
            <FadeInWhenVisible><div className="text-center mb-16"><span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">Our Services</span><h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A] mb-4">Complete NIOS Support</h2></div></FadeInWhenVisible>
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8" staggerDelay={0.15}>
              {services.map((service) => (
                <StaggerItem key={service.title}><ScaleOnHover><Card className="bg-white border border-[#E2E8F0] p-8 card-hover h-full"><div className="flex items-start space-x-4"><motion.div className="bg-[#005EAA]/10 w-14 h-14 rounded-sm flex items-center justify-center flex-shrink-0" whileHover={{ rotate: 10, scale: 1.1 }}><service.icon className="h-7 w-7 text-[#005EAA]" /></motion.div><div><h3 className="text-xl font-sans font-bold text-[#1A1A1A] mb-2">{service.title}</h3><p className="font-sans text-[#475569]">{service.description}</p></div></div></Card></ScaleOnHover></StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        <section className="py-20 sm:py-32 bg-white watermark-bg" data-testid="nios-eligibility">
          <div className="relative z-10 max-w-4xl mx-auto px-6">
            <FadeInWhenVisible><div className="text-center mb-16"><span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">Eligibility</span><h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A]">Who Can Enroll in NIOS?</h2></div></FadeInWhenVisible>
            <StaggerContainer className="space-y-6" staggerDelay={0.15}>
              {eligibility.map((item) => (
                <StaggerItem key={item.level}><motion.div whileHover={{ scale: 1.02 }}><Card className="bg-[#F8FAFC] border border-[#E2E8F0] p-6"><div className="flex items-center justify-between flex-wrap gap-4"><div className="flex items-center space-x-4"><motion.div className="bg-[#005EAA] w-12 h-12 rounded-sm flex items-center justify-center" whileHover={{ rotate: 5 }}><GraduationCap className="h-6 w-6 text-white" /></motion.div><div><h3 className="font-sans font-bold text-[#1A1A1A] text-lg">{item.level}</h3><p className="font-sans text-[#475569]">{item.requirement}</p></div></div><Link to="/contact"><Button variant="outline" className="border-[#005EAA] text-[#005EAA] hover:bg-[#005EAA] hover:text-white">Enquire Now</Button></Link></div></Card></motion.div></StaggerItem>
              ))}
            </StaggerContainer>
            <FadeInWhenVisible delay={0.3}><motion.div className="mt-12 p-6 bg-[#005EAA]/10 border border-[#005EAA]/20 rounded-sm" whileHover={{ scale: 1.01 }}><p className="font-sans text-[#475569] text-center"><strong className="text-[#005EAA]">Note:</strong> There is no upper age limit for NIOS enrollment. Whether you're 15 or 50, NIOS provides an opportunity to complete your education.</p></motion.div></FadeInWhenVisible>
          </div>
        </section>

        <section className="py-20 sm:py-32 bg-[#F8FAFC]" data-testid="nios-process">
          <div className="max-w-4xl mx-auto px-6">
            <FadeInWhenVisible><div className="text-center mb-16"><span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">The Process</span><h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A]">How We Help You Succeed</h2></div></FadeInWhenVisible>
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-[#E2E8F0]"></div>
              <StaggerContainer className="space-y-8" staggerDelay={0.1}>
                {[{ step: "01", title: "Initial Consultation", desc: "Understand your goals and assess eligibility" }, { step: "02", title: "Registration Support", desc: "Complete guidance on NIOS registration process" }, { step: "03", title: "Subject Selection", desc: "Choose the right subjects for your career path" }, { step: "04", title: "TMA Assistance", desc: "Help with Tutor Marked Assignments" }, { step: "05", title: "Exam Coaching", desc: "Comprehensive preparation for NIOS exams" }, { step: "06", title: "Certification", desc: "Support until you receive your certificate" }].map((item, index) => (
                  <StaggerItem key={item.step}><motion.div className="relative pl-20" whileHover={{ x: 10 }}><motion.div className="absolute left-4 w-8 h-8 bg-[#005EAA] rounded-full flex items-center justify-center" whileHover={{ scale: 1.2 }}><span className="text-white font-sans font-bold text-xs">{item.step}</span></motion.div><div className="bg-white p-6 rounded-sm border border-[#E2E8F0] hover:border-[#005EAA]/30 transition-colors"><h4 className="font-sans font-bold text-[#1A1A1A] mb-1">{item.title}</h4><p className="font-sans text-[#475569]">{item.desc}</p></div></motion.div></StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </div>
        </section>

        <section className="py-20 bg-[#1A1A1A]" data-testid="nios-cta">
          <FadeInWhenVisible>
            <div className="max-w-4xl mx-auto px-6 text-center">
              <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white mb-6">Start Your NIOS Journey Today</h2>
              <p className="text-lg font-sans text-gray-300 mb-8">It's never too late to complete your education. Get expert guidance for NIOS at Guru Vyas Academy.</p>
              <motion.div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link to="/contact" data-testid="nios-demo-btn"><ScaleOnHover><Button className="bg-[#005EAA] text-white font-sans font-semibold px-8 py-4 rounded-sm btn-glow">Get Free Consultation</Button></ScaleOnHover></Link>
                <a href="tel:+918779606667" data-testid="nios-call-btn"><ScaleOnHover><Button variant="outline" className="bg-transparent text-white border-2 border-white px-8 py-4 rounded-sm hover:bg-white hover:text-[#1A1A1A]">Call: +91 8779606667</Button></ScaleOnHover></a>
              </motion.div>
            </div>
          </FadeInWhenVisible>
        </section>
      </div>
    </PageTransition>
  );
};
