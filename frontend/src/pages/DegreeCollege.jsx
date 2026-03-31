import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { GraduationCap, BookOpen, Users, CheckCircle, Award, FileText, Calculator, TrendingUp, FlaskConical } from 'lucide-react';
import { FadeInWhenVisible, StaggerContainer, StaggerItem, ScaleOnHover, PageTransition, SlideIn, BounceIcon } from '../components/animations/AnimationComponents';
import { ParallaxHero } from '../components/animations/ParallaxComponents';

const STUDENTS_IMG = "https://images.pexels.com/photos/18012459/pexels-photo-18012459.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";
const bcomSubjects = ["Financial Accounting", "Cost Accounting", "Business Economics", "Business Law", "Auditing", "Taxation"];
const bscSubjects = ["Mathematics", "Physics", "Chemistry", "Statistics", "Computer Science", "Life Sciences"];
const curriculum = [
  { year: "FY B.Com / B.Sc", university: "Mumbai University", duration: "1 Year", support: "All core subjects" },
  { year: "SY B.Com / B.Sc", university: "Mumbai University", duration: "1 Year", support: "All core subjects" },
  { year: "TY B.Com / B.Sc", university: "Mumbai University", duration: "1 Year", support: "All core subjects" },
];

export const DegreeCollege = () => {
  return (
    <PageTransition>
      <div data-testid="degree-page">
        <ParallaxHero backgroundImage={STUDENTS_IMG} overlayClass="bg-[#005EAA]/90" data-testid="degree-hero">
          <div className="max-w-7xl mx-auto px-6 py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <SlideIn direction="left">
                <div>
                  <motion.span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-white/80 mb-4 block" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>Degree College</motion.span>
                  <motion.h1 className="text-4xl sm:text-5xl lg:text-6xl tracking-tighter font-black text-white leading-tight mb-6" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>B.Com & B.Sc Tutorials</motion.h1>
                  <motion.p className="text-lg font-sans text-white/90 leading-relaxed mb-6" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>Advanced tutorials for Mumbai University curriculum. We help degree college students manage complex modules with simplified notes.</motion.p>
                  <motion.div className="flex flex-wrap gap-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                    {["B.Com", "B.Sc", "Mumbai University"].map((item) => (<motion.div key={item} className="bg-white/10 backdrop-blur px-4 py-2 rounded-sm" whileHover={{ scale: 1.05 }}><span className="font-sans font-bold text-white">{item}</span></motion.div>))}
                  </motion.div>
                </div>
              </SlideIn>
              <SlideIn direction="right"><motion.div className="bg-white text-[#005EAA] p-8 rounded-sm shadow-2xl" whileHover={{ y: -5 }}><div className="text-5xl font-sans font-black mb-2">FY-TY</div><div className="font-sans text-[#475569]">All Years Covered</div></motion.div></SlideIn>
            </div>
          </div>
        </ParallaxHero>

        <section className="py-20 sm:py-32 bg-white" data-testid="degree-programs">
          <div className="max-w-7xl mx-auto px-6">
            <FadeInWhenVisible><div className="text-center mb-16"><span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">Our Programs</span><h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A] mb-4">Comprehensive Degree Support</h2></div></FadeInWhenVisible>
            <StaggerContainer className="grid grid-cols-1 lg:grid-cols-2 gap-8" staggerDelay={0.2}>
              <StaggerItem><ScaleOnHover><Card className="bg-[#F8FAFC] border border-[#E2E8F0] p-8 sm:p-10 h-full"><div className="flex items-center space-x-4 mb-6"><motion.div className="bg-[#005EAA] w-16 h-16 rounded-sm flex items-center justify-center" whileHover={{ rotate: 10 }}><Calculator className="h-8 w-8 text-white" /></motion.div><div><h3 className="text-2xl font-sans font-bold text-[#1A1A1A]">B.Com Tutorials</h3><p className="font-sans text-[#475569]">Bachelor of Commerce</p></div></div><p className="font-sans text-[#475569] mb-6">Comprehensive coaching for all B.Com subjects with focus on conceptual clarity.</p><div className="grid grid-cols-2 gap-3">{bcomSubjects.map((subject) => (<motion.div key={subject} className="flex items-center space-x-2" whileHover={{ x: 3 }}><CheckCircle className="h-4 w-4 text-[#005EAA]" /><span className="font-sans text-sm text-[#475569]">{subject}</span></motion.div>))}</div></Card></ScaleOnHover></StaggerItem>
              <StaggerItem><ScaleOnHover><Card className="bg-[#F8FAFC] border border-[#E2E8F0] p-8 sm:p-10 h-full"><div className="flex items-center space-x-4 mb-6"><motion.div className="bg-[#005EAA] w-16 h-16 rounded-sm flex items-center justify-center" whileHover={{ rotate: 10 }}><FlaskConical className="h-8 w-8 text-white" /></motion.div><div><h3 className="text-2xl font-sans font-bold text-[#1A1A1A]">B.Sc Tutorials</h3><p className="font-sans text-[#475569]">Bachelor of Science</p></div></div><p className="font-sans text-[#475569] mb-6">Expert guidance for B.Sc students with practical lab support.</p><div className="grid grid-cols-2 gap-3">{bscSubjects.map((subject) => (<motion.div key={subject} className="flex items-center space-x-2" whileHover={{ x: 3 }}><CheckCircle className="h-4 w-4 text-[#005EAA]" /><span className="font-sans text-sm text-[#475569]">{subject}</span></motion.div>))}</div></Card></ScaleOnHover></StaggerItem>
            </StaggerContainer>
          </div>
        </section>

        <section className="py-20 sm:py-32 bg-[#F8FAFC]" data-testid="degree-curriculum">
          <div className="max-w-5xl mx-auto px-6">
            <FadeInWhenVisible><div className="text-center mb-16"><span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">Program Structure</span><h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A]">Three-Year Degree Support</h2></div></FadeInWhenVisible>
            <FadeInWhenVisible delay={0.2}><Card className="bg-white border border-[#E2E8F0] overflow-hidden"><Table><TableHeader><TableRow className="bg-[#005EAA]"><TableHead className="text-white font-sans font-bold">Year</TableHead><TableHead className="text-white font-sans font-bold">University</TableHead><TableHead className="text-white font-sans font-bold">Duration</TableHead><TableHead className="text-white font-sans font-bold">Support</TableHead></TableRow></TableHeader><TableBody>{curriculum.map((row, index) => (<motion.tr key={row.year} className={index % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFC]'} whileHover={{ backgroundColor: '#EFF6FF' }}><TableCell className="font-sans font-semibold text-[#1A1A1A]">{row.year}</TableCell><TableCell className="font-sans text-[#475569]">{row.university}</TableCell><TableCell className="font-sans text-[#475569]">{row.duration}</TableCell><TableCell className="font-sans font-semibold text-[#005EAA]">{row.support}</TableCell></motion.tr>))}</TableBody></Table></Card></FadeInWhenVisible>
          </div>
        </section>

        <section className="py-20 sm:py-32 bg-white watermark-bg" data-testid="degree-features">
          <div className="relative z-10 max-w-7xl mx-auto px-6">
            <FadeInWhenVisible><div className="text-center mb-16"><span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">Why Choose Us</span><h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A]">Simplified Learning for Complex Modules</h2></div></FadeInWhenVisible>
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" staggerDelay={0.1}>
              {[{ icon: FileText, title: "Simplified Notes", desc: "Complex university modules broken down into easy-to-understand notes" }, { icon: Award, title: "University Aligned", desc: "100% coverage of Mumbai University syllabus and exam patterns" }, { icon: Users, title: "Small Batches", desc: "Personal attention with limited batch sizes" }, { icon: BookOpen, title: "Practical Support", desc: "Lab practicals and project guidance for B.Sc students" }, { icon: TrendingUp, title: "Exam Strategies", desc: "Tips and techniques for scoring high in university exams" }, { icon: GraduationCap, title: "Career Guidance", desc: "Support for higher education and career planning" }].map((feature, index) => (
                <StaggerItem key={index}><ScaleOnHover><Card className="bg-[#F8FAFC] border border-[#E2E8F0] p-8 card-hover h-full"><BounceIcon><feature.icon className="h-10 w-10 text-[#005EAA] mb-4" /></BounceIcon><h3 className="font-sans font-bold text-[#1A1A1A] text-lg mb-2">{feature.title}</h3><p className="font-sans text-[#475569]">{feature.desc}</p></Card></ScaleOnHover></StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        <section className="py-20 bg-[#1A1A1A]" data-testid="degree-cta">
          <FadeInWhenVisible>
            <div className="max-w-4xl mx-auto px-6 text-center">
              <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white mb-6">Excel in Your Degree Course</h2>
              <p className="text-lg font-sans text-gray-300 mb-8">Get expert guidance for B.Com and B.Sc from experienced faculty.</p>
              <motion.div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link to="/contact" data-testid="degree-demo-btn"><ScaleOnHover><Button className="bg-[#005EAA] text-white font-sans font-semibold px-8 py-4 rounded-sm btn-glow">Book Free Demo Class</Button></ScaleOnHover></Link>
                <a href="tel:+918779606667" data-testid="degree-call-btn"><ScaleOnHover><Button variant="outline" className="bg-transparent text-white border-2 border-white px-8 py-4 rounded-sm hover:bg-white hover:text-[#1A1A1A]">Call: +91 8779606667</Button></ScaleOnHover></a>
              </motion.div>
            </div>
          </FadeInWhenVisible>
        </section>
      </div>
    </PageTransition>
  );
};
