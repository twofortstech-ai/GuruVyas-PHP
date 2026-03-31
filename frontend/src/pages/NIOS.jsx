import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { CheckCircle, BookOpen, FileText, Calendar, Users, Award, HelpCircle, Clock, GraduationCap } from 'lucide-react';

const services = [
  { 
    icon: FileText, 
    title: "Registration Guidance", 
    description: "Complete assistance with NIOS registration process, document verification, and admission support." 
  },
  { 
    icon: BookOpen, 
    title: "TMA (Assignments)", 
    description: "Expert help with Tutor Marked Assignments - understanding requirements, research, and completion." 
  },
  { 
    icon: Calendar, 
    title: "Exam Preparation", 
    description: "Comprehensive coaching for NIOS exams with study materials, practice tests, and revision sessions." 
  },
  { 
    icon: HelpCircle, 
    title: "Subject Selection", 
    description: "Guidance on choosing the right subjects based on career goals and academic strengths." 
  },
];

const benefits = [
  "Flexible study timings to suit working students",
  "No age limit for enrollment",
  "Transfer of credits from previous boards",
  "Study at your own pace",
  "Recognized by all universities and employers",
  "Multiple exam attempts allowed",
];

const eligibility = [
  { level: "Secondary (10th)", requirement: "Passed Class 8th or equivalent" },
  { level: "Senior Secondary (12th)", requirement: "Passed 10th from any recognized board" },
];

export const NIOS = () => {
  return (
    <div data-testid="nios-page">
      {/* Hero Section */}
      <section className="relative py-20 sm:py-32 bg-[#005EAA]" data-testid="nios-hero">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-white/80 mb-4 block">
              NIOS Support
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl tracking-tighter font-black text-white leading-tight mb-6">
              National Institute of Open Schooling
            </h1>
            <p className="text-lg font-serif text-white/90 leading-relaxed mb-6">
              Flexible education for students who need an alternative path to academic success. 
              Our dedicated NIOS support program provides complete guidance from registration 
              to exam preparation.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="bg-white/10 backdrop-blur px-4 py-2 rounded-sm">
                <span className="font-sans font-bold text-white">Secondary (10th)</span>
              </div>
              <div className="bg-white/10 backdrop-blur px-4 py-2 rounded-sm">
                <span className="font-sans font-bold text-white">Senior Secondary (12th)</span>
              </div>
              <div className="bg-white/10 backdrop-blur px-4 py-2 rounded-sm">
                <span className="font-sans font-bold text-white">Flexible Learning</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What is NIOS */}
      <section className="py-20 sm:py-32 bg-white" data-testid="what-is-nios">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">
                What is NIOS?
              </span>
              <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A] mb-6">
                Your Second Chance at Education
              </h2>
              <p className="text-lg font-serif text-[#475569] leading-relaxed mb-6">
                The National Institute of Open Schooling (NIOS) is the largest open schooling system 
                in the world, providing opportunities to continue education for those who missed 
                regular schooling or need flexibility in their learning journey.
              </p>
              <p className="text-lg font-serif text-[#475569] leading-relaxed mb-6">
                NIOS certificates are recognized by all Indian universities and employers, 
                making it a legitimate and valuable alternative to traditional board education.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-[#005EAA] flex-shrink-0" />
                    <span className="font-serif text-[#475569]">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <Card className="bg-[#005EAA] text-white p-8 text-center">
                <GraduationCap className="h-10 w-10 mx-auto mb-4 opacity-80" />
                <div className="text-3xl font-sans font-black mb-2">10th</div>
                <div className="font-sans text-sm">Secondary</div>
              </Card>
              <Card className="bg-[#F8FAFC] border border-[#E2E8F0] p-8 text-center">
                <Award className="h-10 w-10 mx-auto mb-4 text-[#005EAA]" />
                <div className="text-3xl font-sans font-black text-[#005EAA] mb-2">12th</div>
                <div className="font-sans text-sm text-[#475569]">Sr. Secondary</div>
              </Card>
              <Card className="bg-[#F8FAFC] border border-[#E2E8F0] p-8 text-center">
                <Clock className="h-10 w-10 mx-auto mb-4 text-[#005EAA]" />
                <div className="text-3xl font-sans font-black text-[#005EAA] mb-2">Flexible</div>
                <div className="font-sans text-sm text-[#475569]">Timings</div>
              </Card>
              <Card className="bg-[#005EAA] text-white p-8 text-center">
                <Users className="h-10 w-10 mx-auto mb-4 opacity-80" />
                <div className="text-3xl font-sans font-black mb-2">All Ages</div>
                <div className="font-sans text-sm">Welcome</div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section className="py-20 sm:py-32 bg-[#F8FAFC]" data-testid="nios-services">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">
              Our Services
            </span>
            <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A] mb-4">
              Complete NIOS Support
            </h2>
            <p className="text-lg font-serif text-[#475569] max-w-2xl mx-auto">
              From registration to certification, we guide you through every step of your NIOS journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service) => (
              <Card key={service.title} className="bg-white border border-[#E2E8F0] p-8 card-hover">
                <div className="flex items-start space-x-4">
                  <div className="bg-[#005EAA]/10 w-14 h-14 rounded-sm flex items-center justify-center flex-shrink-0">
                    <service.icon className="h-7 w-7 text-[#005EAA]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-sans font-bold text-[#1A1A1A] mb-2">{service.title}</h3>
                    <p className="font-serif text-[#475569]">{service.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility */}
      <section className="py-20 sm:py-32 bg-white watermark-bg" data-testid="nios-eligibility">
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">
              Eligibility
            </span>
            <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A]">
              Who Can Enroll in NIOS?
            </h2>
          </div>

          <div className="space-y-6">
            {eligibility.map((item) => (
              <Card key={item.level} className="bg-[#F8FAFC] border border-[#E2E8F0] p-6">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center space-x-4">
                    <div className="bg-[#005EAA] w-12 h-12 rounded-sm flex items-center justify-center">
                      <GraduationCap className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-sans font-bold text-[#1A1A1A] text-lg">{item.level}</h3>
                      <p className="font-serif text-[#475569]">{item.requirement}</p>
                    </div>
                  </div>
                  <Link to="/contact">
                    <Button variant="outline" className="border-[#005EAA] text-[#005EAA] hover:bg-[#005EAA] hover:text-white">
                      Enquire Now
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-12 p-6 bg-[#005EAA]/10 border border-[#005EAA]/20 rounded-sm">
            <p className="font-serif text-[#475569] text-center">
              <strong className="text-[#005EAA]">Note:</strong> There is no upper age limit for NIOS enrollment. 
              Whether you're 15 or 50, NIOS provides an opportunity to complete your education.
            </p>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 sm:py-32 bg-[#F8FAFC]" data-testid="nios-process">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">
              The Process
            </span>
            <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A]">
              How We Help You Succeed
            </h2>
          </div>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-[#E2E8F0]"></div>

            <div className="space-y-8">
              {[
                { step: "01", title: "Initial Consultation", desc: "Understand your goals and assess eligibility" },
                { step: "02", title: "Registration Support", desc: "Complete guidance on NIOS registration process" },
                { step: "03", title: "Subject Selection", desc: "Choose the right subjects for your career path" },
                { step: "04", title: "TMA Assistance", desc: "Help with Tutor Marked Assignments" },
                { step: "05", title: "Exam Coaching", desc: "Comprehensive preparation for NIOS exams" },
                { step: "06", title: "Certification", desc: "Support until you receive your certificate" },
              ].map((item, index) => (
                <div key={item.step} className="relative pl-20">
                  <div className="absolute left-4 w-8 h-8 bg-[#005EAA] rounded-full flex items-center justify-center">
                    <span className="text-white font-sans font-bold text-xs">{item.step}</span>
                  </div>
                  <div className="bg-white p-6 rounded-sm border border-[#E2E8F0]">
                    <h4 className="font-sans font-bold text-[#1A1A1A] mb-1">{item.title}</h4>
                    <p className="font-serif text-[#475569]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#1A1A1A]" data-testid="nios-cta">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white mb-6">
            Start Your NIOS Journey Today
          </h2>
          <p className="text-lg font-serif text-gray-300 mb-8">
            It's never too late to complete your education. Get expert guidance for NIOS at Guru Vyas Academy.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/contact" data-testid="nios-demo-btn">
              <Button className="bg-[#005EAA] text-white font-sans font-semibold px-8 py-4 rounded-sm hover:bg-[#004B87] btn-glow transition-all duration-300">
                Get Free Consultation
              </Button>
            </Link>
            <a href="tel:+918779606667" data-testid="nios-call-btn">
              <Button variant="outline" className="bg-transparent text-white font-sans font-semibold border-2 border-white px-8 py-4 rounded-sm hover:bg-white hover:text-[#1A1A1A] transition-all duration-300">
                Call: +91 8779606667
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
