import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Atom, FlaskConical, Dna, Calculator, CheckCircle, Target } from 'lucide-react';
import { 
  FadeInWhenVisible, 
  StaggerContainer, 
  StaggerItem,
  ScaleOnHover,
  PageTransition,
  SlideIn,
  BounceIcon
} from '../components/animations/AnimationComponents';
import { ParallaxHero } from '../components/animations/ParallaxComponents';

const STUDENTS_IMG = "https://images.pexels.com/photos/18012459/pexels-photo-18012459.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";

const subjects = [
  { icon: Atom, name: "Physics", topics: "Mechanics, Thermodynamics, Optics, Electromagnetism, Modern Physics" },
  { icon: FlaskConical, name: "Chemistry", topics: "Organic, Inorganic, Physical Chemistry, Lab practicals" },
  { icon: Dna, name: "Biology", topics: "Botany, Zoology, Human Physiology, Genetics" },
  { icon: Calculator, name: "Mathematics", topics: "Calculus, Algebra, Coordinate Geometry, Statistics" },
];

const curriculum = [
  { class: "FYJC (11th)", stream: "Science", subjects: "PCM / PCB", focus: "Foundation + Board Prep" },
  { class: "SYJC (12th)", stream: "Science", subjects: "PCM / PCB", focus: "Board + Entrance Prep" },
];

export const JuniorCollegeScience = () => {
  return (
    <PageTransition>
      <div data-testid="jc-science-page">
        {/* Hero Section */}
        <ParallaxHero backgroundImage={STUDENTS_IMG} overlayClass="bg-[#005EAA]/90" data-testid="jc-science-hero">
          <div className="max-w-7xl mx-auto px-6 py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <SlideIn direction="left">
                <div>
                  <motion.span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-white/80 mb-4 block" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
                    Junior College - Science
                  </motion.span>
                  <motion.h1 className="text-4xl sm:text-5xl lg:text-6xl tracking-tighter font-black text-white leading-tight mb-6" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                    Science Excellence (XI - XII)
                  </motion.h1>
                  <motion.p className="text-lg font-sans text-white/90 leading-relaxed mb-6" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                    Rigorous preparation for HSC Boards combined with strong foundation building for 
                    competitive entrance exams.
                  </motion.p>
                  <motion.div className="flex flex-wrap gap-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                    {["PCM Stream", "PCB Stream", "HSC Board"].map((item) => (
                      <motion.div key={item} className="bg-white/10 backdrop-blur px-4 py-2 rounded-sm" whileHover={{ scale: 1.05 }}>
                        <span className="font-sans font-bold text-white">{item}</span>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </SlideIn>
              <SlideIn direction="right">
                <motion.div className="bg-white text-[#005EAA] p-8 rounded-sm shadow-2xl" whileHover={{ y: -5 }}>
                  <div className="text-5xl font-sans font-black mb-2">XI-XII</div>
                  <div className="font-sans text-[#475569]">Science Stream</div>
                </motion.div>
              </SlideIn>
            </div>
          </div>
        </ParallaxHero>

        {/* Subjects */}
        <section className="py-20 sm:py-32 bg-white" data-testid="jc-subjects-section">
          <div className="max-w-7xl mx-auto px-6">
            <FadeInWhenVisible>
              <div className="text-center mb-16">
                <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">Subject Expertise</span>
                <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A] mb-4">Comprehensive Science Coaching</h2>
              </div>
            </FadeInWhenVisible>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" staggerDelay={0.1}>
              {subjects.map((subject) => (
                <StaggerItem key={subject.name}>
                  <ScaleOnHover>
                    <Card className="bg-[#F8FAFC] border border-[#E2E8F0] p-6 card-hover h-full">
                      <BounceIcon>
                        <div className="bg-[#005EAA]/10 w-14 h-14 rounded-sm flex items-center justify-center mb-4">
                          <subject.icon className="h-7 w-7 text-[#005EAA]" />
                        </div>
                      </BounceIcon>
                      <h3 className="text-lg font-sans font-bold text-[#1A1A1A] mb-2">{subject.name}</h3>
                      <p className="font-sans text-[#475569] text-sm">{subject.topics}</p>
                    </Card>
                  </ScaleOnHover>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Program Structure */}
        <section className="py-20 sm:py-32 bg-[#F8FAFC]" data-testid="program-structure">
          <div className="max-w-5xl mx-auto px-6">
            <FadeInWhenVisible>
              <div className="text-center mb-16">
                <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">Program Structure</span>
                <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A]">Two-Year Science Program</h2>
              </div>
            </FadeInWhenVisible>

            <FadeInWhenVisible delay={0.2}>
              <Card className="bg-white border border-[#E2E8F0] overflow-hidden mb-12">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-[#005EAA]">
                      <TableHead className="text-white font-sans font-bold">Class</TableHead>
                      <TableHead className="text-white font-sans font-bold">Stream</TableHead>
                      <TableHead className="text-white font-sans font-bold">Subjects</TableHead>
                      <TableHead className="text-white font-sans font-bold">Focus</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {curriculum.map((row, index) => (
                      <motion.tr key={row.class} className={index % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFC]'} whileHover={{ backgroundColor: '#EFF6FF' }}>
                        <TableCell className="font-sans font-semibold text-[#1A1A1A]">{row.class}</TableCell>
                        <TableCell className="font-sans text-[#475569]">{row.stream}</TableCell>
                        <TableCell className="font-sans text-[#475569]">{row.subjects}</TableCell>
                        <TableCell className="font-sans font-semibold text-[#005EAA]">{row.focus}</TableCell>
                      </motion.tr>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </FadeInWhenVisible>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8" staggerDelay={0.15}>
              <StaggerItem>
                <ScaleOnHover>
                  <Card className="bg-white border border-[#E2E8F0] p-8 h-full">
                    <h3 className="font-sans font-bold text-xl text-[#1A1A1A] mb-4 flex items-center">
                      <Target className="h-6 w-6 text-[#005EAA] mr-3" />PCM Stream
                    </h3>
                    <p className="font-sans text-[#475569] mb-4">Ideal for Engineering, Architecture, or pure sciences.</p>
                    <ul className="space-y-2">
                      {["JEE Foundation", "CET Preparation", "Board Excellence"].map((item) => (
                        <li key={item} className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-[#005EAA]" />
                          <span className="font-sans text-[#475569]">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </ScaleOnHover>
              </StaggerItem>
              <StaggerItem>
                <ScaleOnHover>
                  <Card className="bg-white border border-[#E2E8F0] p-8 h-full">
                    <h3 className="font-sans font-bold text-xl text-[#1A1A1A] mb-4 flex items-center">
                      <Dna className="h-6 w-6 text-[#005EAA] mr-3" />PCB Stream
                    </h3>
                    <p className="font-sans text-[#475569] mb-4">Perfect for Medical, Pharmacy, or Life Sciences careers.</p>
                    <ul className="space-y-2">
                      {["NEET Foundation", "Medical Entrance Prep", "Board Excellence"].map((item) => (
                        <li key={item} className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-[#005EAA]" />
                          <span className="font-sans text-[#475569]">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </ScaleOnHover>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </section>

        {/* Why Choose */}
        <section className="py-20 sm:py-32 bg-white watermark-bg" data-testid="why-choose">
          <div className="relative z-10 max-w-7xl mx-auto px-6">
            <FadeInWhenVisible>
              <div className="text-center mb-16">
                <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">The Guru Vyas Advantage</span>
                <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A]">Rigorous & Achievement-Oriented</h2>
              </div>
            </FadeInWhenVisible>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" staggerDelay={0.1}>
              {[
                { title: "Expert Faculty", desc: "Teachers with 15+ years of experience in HSC and entrance exam coaching" },
                { title: "Dual Focus", desc: "Balanced preparation for both board exams and competitive entrances" },
                { title: "Regular Mock Tests", desc: "Weekly tests simulating actual exam patterns and difficulty levels" },
                { title: "Lab Practicals", desc: "Hands-on practical sessions for Physics, Chemistry, and Biology" },
                { title: "Doubt Sessions", desc: "Daily doubt-clearing sessions to ensure concept clarity" },
                { title: "Study Material", desc: "Comprehensive notes, question banks, and previous year papers" },
              ].map((feature, index) => (
                <StaggerItem key={index}>
                  <ScaleOnHover>
                    <Card className="bg-[#F8FAFC] border border-[#E2E8F0] p-6 card-hover h-full">
                      <CheckCircle className="h-8 w-8 text-[#005EAA] mb-4" />
                      <h3 className="font-sans font-bold text-[#1A1A1A] text-lg mb-2">{feature.title}</h3>
                      <p className="font-sans text-[#475569]">{feature.desc}</p>
                    </Card>
                  </ScaleOnHover>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-[#1A1A1A]" data-testid="jc-science-cta">
          <FadeInWhenVisible>
            <div className="max-w-4xl mx-auto px-6 text-center">
              <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white mb-6">Ready to Excel in Science?</h2>
              <p className="text-lg font-sans text-gray-300 mb-8">Join the best Junior College Science coaching in Vashi.</p>
              <motion.div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link to="/contact" data-testid="jc-science-demo-btn">
                  <ScaleOnHover><Button className="bg-[#005EAA] text-white font-sans font-semibold px-8 py-4 rounded-sm btn-glow">Book Free Demo Class</Button></ScaleOnHover>
                </Link>
                <a href="tel:+918779606667" data-testid="jc-science-call-btn">
                  <ScaleOnHover><Button variant="outline" className="bg-transparent text-white border-2 border-white px-8 py-4 rounded-sm hover:bg-white hover:text-[#1A1A1A]">Call: +91 8779606667</Button></ScaleOnHover>
                </a>
              </motion.div>
            </div>
          </FadeInWhenVisible>
        </section>
      </div>
    </PageTransition>
  );
};
