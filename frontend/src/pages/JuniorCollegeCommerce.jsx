import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Calculator, BookOpen, TrendingUp, FileText, CheckCircle, Briefcase, Users } from 'lucide-react';
import { FadeInWhenVisible, StaggerContainer, StaggerItem, ScaleOnHover, PageTransition, SlideIn, BounceIcon } from '../components/animations/AnimationComponents';
import { ParallaxHero } from '../components/animations/ParallaxComponents';

const STUDENTS_IMG = "https://images.pexels.com/photos/18012459/pexels-photo-18012459.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";

const subjects = [
  { icon: Calculator, name: "Accounts", topics: "Financial Statements, Partnership, Company Accounts, Cost Accounting" },
  { icon: BookOpen, name: "Organization of Commerce", topics: "Business Organization, Management, Banking, Insurance" },
  { icon: FileText, name: "Secretarial Practice", topics: "Company Formation, Meetings, Documents, Corporate Governance" },
  { icon: TrendingUp, name: "Economics", topics: "Micro & Macro Economics, Indian Economy, Business Economics" },
];

const curriculum = [
  { class: "FYJC (11th)", stream: "Commerce", subjects: "Accounts, OC, SP, Economics", focus: "Foundation Building" },
  { class: "SYJC (12th)", stream: "Commerce", subjects: "Accounts, OC, SP, Economics", focus: "Board Excellence" },
];

export const JuniorCollegeCommerce = () => {
  return (
    <PageTransition>
      <div data-testid="jc-commerce-page">
        <ParallaxHero backgroundImage={STUDENTS_IMG} overlayClass="bg-[#005EAA]/90" data-testid="jc-commerce-hero">
          <div className="max-w-7xl mx-auto px-6 py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <SlideIn direction="left">
                <div>
                  <motion.span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-white/80 mb-4 block" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>Junior College - Commerce</motion.span>
                  <motion.h1 className="text-4xl sm:text-5xl lg:text-6xl tracking-tighter font-black text-white leading-tight mb-6" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>Commerce Mastery (XI - XII)</motion.h1>
                  <motion.p className="text-lg font-sans text-white/90 leading-relaxed mb-6" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>Specialized coaching with focus on practical application of concepts. Industry-expert faculty ensures real-world understanding.</motion.p>
                  <motion.div className="flex flex-wrap gap-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                    {["Accounts", "Economics", "OC & SP"].map((item) => (
                      <motion.div key={item} className="bg-white/10 backdrop-blur px-4 py-2 rounded-sm" whileHover={{ scale: 1.05 }}><span className="font-sans font-bold text-white">{item}</span></motion.div>
                    ))}
                  </motion.div>
                </div>
              </SlideIn>
              <SlideIn direction="right">
                <motion.div className="bg-white text-[#005EAA] p-8 rounded-sm shadow-2xl" whileHover={{ y: -5 }}><div className="text-5xl font-sans font-black mb-2">XI-XII</div><div className="font-sans text-[#475569]">Commerce Stream</div></motion.div>
              </SlideIn>
            </div>
          </div>
        </ParallaxHero>

        <section className="py-12 bg-[#1A1A1A]" data-testid="usp-banner">
          <FadeInWhenVisible>
            <div className="max-w-4xl mx-auto px-6 text-center">
              <motion.div className="flex items-center justify-center space-x-4" whileHover={{ scale: 1.02 }}>
                <Briefcase className="h-8 w-8 text-[#005EAA]" />
                <p className="text-xl font-sans font-semibold text-white">Industry-Expert Faculty Teaching Practical Application of Commerce Concepts</p>
              </motion.div>
            </div>
          </FadeInWhenVisible>
        </section>

        <section className="py-20 sm:py-32 bg-white" data-testid="commerce-subjects">
          <div className="max-w-7xl mx-auto px-6">
            <FadeInWhenVisible><div className="text-center mb-16"><span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">Core Commerce Subjects</span><h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A] mb-4">Specialized Commerce Coaching</h2></div></FadeInWhenVisible>
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" staggerDelay={0.1}>
              {subjects.map((subject) => (
                <StaggerItem key={subject.name}><ScaleOnHover><Card className="bg-[#F8FAFC] border border-[#E2E8F0] p-6 card-hover h-full"><BounceIcon><div className="bg-[#005EAA]/10 w-14 h-14 rounded-sm flex items-center justify-center mb-4"><subject.icon className="h-7 w-7 text-[#005EAA]" /></div></BounceIcon><h3 className="text-lg font-sans font-bold text-[#1A1A1A] mb-2">{subject.name}</h3><p className="font-sans text-[#475569] text-sm">{subject.topics}</p></Card></ScaleOnHover></StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        <section className="py-20 sm:py-32 bg-[#F8FAFC]" data-testid="commerce-program">
          <div className="max-w-5xl mx-auto px-6">
            <FadeInWhenVisible><div className="text-center mb-16"><span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">Program Structure</span><h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A]">Two-Year Commerce Program</h2></div></FadeInWhenVisible>
            <FadeInWhenVisible delay={0.2}>
              <Card className="bg-white border border-[#E2E8F0] overflow-hidden mb-12">
                <Table><TableHeader><TableRow className="bg-[#005EAA]"><TableHead className="text-white font-sans font-bold">Class</TableHead><TableHead className="text-white font-sans font-bold">Stream</TableHead><TableHead className="text-white font-sans font-bold">Subjects</TableHead><TableHead className="text-white font-sans font-bold">Focus</TableHead></TableRow></TableHeader>
                  <TableBody>{curriculum.map((row, index) => (<motion.tr key={row.class} className={index % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFC]'} whileHover={{ backgroundColor: '#EFF6FF' }}><TableCell className="font-sans font-semibold text-[#1A1A1A]">{row.class}</TableCell><TableCell className="font-sans text-[#475569]">{row.stream}</TableCell><TableCell className="font-sans text-[#475569]">{row.subjects}</TableCell><TableCell className="font-sans font-semibold text-[#005EAA]">{row.focus}</TableCell></motion.tr>))}</TableBody>
                </Table>
              </Card>
            </FadeInWhenVisible>
            <FadeInWhenVisible delay={0.3}><div className="text-center mb-8"><h3 className="text-2xl font-sans font-bold text-[#1A1A1A] mb-4">Career Paths After Commerce</h3></div></FadeInWhenVisible>
            <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-4" staggerDelay={0.05}>
              {["Chartered Accountancy", "Company Secretary", "MBA", "Banking & Finance", "Business Management", "Cost Accounting", "Civil Services", "Entrepreneurship"].map((career) => (
                <StaggerItem key={career}><motion.div className="bg-white border border-[#E2E8F0] p-4 rounded-sm text-center" whileHover={{ scale: 1.05, borderColor: '#005EAA' }}><span className="font-sans text-sm font-medium text-[#475569]">{career}</span></motion.div></StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        <section className="py-20 sm:py-32 bg-white watermark-bg" data-testid="commerce-features">
          <div className="relative z-10 max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <SlideIn direction="left">
                <StaggerContainer className="grid grid-cols-2 gap-6" staggerDelay={0.1}>
                  {[{ icon: Calculator, number: "4", label: "Core Subjects", primary: true }, { icon: Users, number: "15", label: "Max Batch Size", primary: false }, { icon: Briefcase, number: "100%", label: "Practical Focus", primary: false }, { icon: TrendingUp, number: "Expert", label: "Industry Faculty", primary: true }].map((stat) => (
                    <StaggerItem key={stat.label}><ScaleOnHover><Card className={`p-8 text-center ${stat.primary ? 'bg-[#005EAA] text-white' : 'bg-[#F8FAFC] border border-[#E2E8F0]'}`}><stat.icon className={`h-10 w-10 mx-auto mb-4 ${stat.primary ? 'opacity-80' : 'text-[#005EAA]'}`} /><div className={`text-3xl font-sans font-black mb-2 ${stat.primary ? '' : 'text-[#005EAA]'}`}>{stat.number}</div><div className={`font-sans text-sm ${stat.primary ? '' : 'text-[#475569]'}`}>{stat.label}</div></Card></ScaleOnHover></StaggerItem>
                  ))}
                </StaggerContainer>
              </SlideIn>
              <SlideIn direction="right">
                <div><span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">What Sets Us Apart</span><h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A] mb-8">Practical Commerce Education</h2>
                  <StaggerContainer className="space-y-6" staggerDelay={0.1}>
                    {[{ title: "Industry Expert Faculty", desc: "Teachers with real-world commerce experience" }, { title: "Practical Application Focus", desc: "Learn how commerce concepts apply in real business scenarios" }, { title: "CA/CS Foundation Prep", desc: "Strong foundation for professional courses" }, { title: "Case Study Approach", desc: "Real business cases integrated into curriculum" }].map((feature, index) => (
                      <StaggerItem key={index}><motion.div className="flex items-start space-x-4" whileHover={{ x: 5 }}><motion.div whileHover={{ scale: 1.2 }}><CheckCircle className="h-6 w-6 text-[#005EAA] mt-0.5 flex-shrink-0" /></motion.div><div><h4 className="font-sans font-bold text-[#1A1A1A]">{feature.title}</h4><p className="font-sans text-[#475569]">{feature.desc}</p></div></motion.div></StaggerItem>
                    ))}
                  </StaggerContainer>
                </div>
              </SlideIn>
            </div>
          </div>
        </section>

        <section className="py-20 bg-[#1A1A1A]" data-testid="jc-commerce-cta">
          <FadeInWhenVisible>
            <div className="max-w-4xl mx-auto px-6 text-center">
              <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white mb-6">Build Your Commerce Career Foundation</h2>
              <p className="text-lg font-sans text-gray-300 mb-8">Join the best Junior College Commerce coaching in Vashi.</p>
              <motion.div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link to="/contact" data-testid="jc-commerce-demo-btn"><ScaleOnHover><Button className="bg-[#005EAA] text-white font-sans font-semibold px-8 py-4 rounded-sm btn-glow">Book Free Demo Class</Button></ScaleOnHover></Link>
                <a href="tel:+918779606667" data-testid="jc-commerce-call-btn"><ScaleOnHover><Button variant="outline" className="bg-transparent text-white border-2 border-white px-8 py-4 rounded-sm hover:bg-white hover:text-[#1A1A1A]">Call: +91 8779606667</Button></ScaleOnHover></a>
              </motion.div>
            </div>
          </FadeInWhenVisible>
        </section>
      </div>
    </PageTransition>
  );
};
