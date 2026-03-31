import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { ArrowRight, BookOpen, Users, Clock, CheckCircle, Calculator, FlaskConical, Languages } from 'lucide-react';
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
import { ParallaxHero } from '../components/animations/ParallaxComponents';

const STUDENTS_IMG = "https://images.pexels.com/photos/18012463/pexels-photo-18012463.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";

const subjects = [
  { icon: Calculator, name: "Mathematics", topics: "Algebra, Geometry, Trigonometry, Statistics" },
  { icon: FlaskConical, name: "Science", topics: "Physics, Chemistry, Biology fundamentals" },
  { icon: Languages, name: "English", topics: "Grammar, Composition, Literature, Comprehension" },
];

const curriculum = [
  { class: "Class VII", boards: "CBSE / ICSE", subjects: "Maths, Science, English", batchSize: "Max 15" },
  { class: "Class VIII", boards: "CBSE / ICSE", subjects: "Maths, Science, English", batchSize: "Max 15" },
  { class: "Class IX", boards: "CBSE / ICSE", subjects: "Maths, Science, English", batchSize: "Max 15" },
  { class: "Class X", boards: "CBSE / ICSE / SSC", subjects: "Maths, Science, English", batchSize: "Max 12" },
];

export const School = () => {
  return (
    <PageTransition>
      <div data-testid="school-page">
        {/* Hero Section */}
        <ParallaxHero 
          backgroundImage={STUDENTS_IMG}
          overlayClass="bg-[#005EAA]/90"
          data-testid="school-hero"
        >
          <div className="max-w-7xl mx-auto px-6 py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <SlideIn direction="left">
                <div>
                  <motion.span 
                    className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-white/80 mb-4 block"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    School Section
                  </motion.span>
                  <motion.h1 
                    className="text-4xl sm:text-5xl lg:text-6xl tracking-tighter font-black text-white leading-tight mb-6"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    Building Strong Foundations (VII - X)
                  </motion.h1>
                  <motion.p 
                    className="text-lg font-sans text-white/90 leading-relaxed mb-6"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    Expert coaching for CBSE and ICSE board students. Our comprehensive program focuses on 
                    developing a strong foundation in Mathematics, Science, and English.
                  </motion.p>
                  <motion.div 
                    className="flex flex-wrap gap-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    {["CBSE Board", "ICSE Board", "SSC Board"].map((board, i) => (
                      <motion.div 
                        key={board}
                        className="bg-white/10 backdrop-blur px-4 py-2 rounded-sm"
                        whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.2)' }}
                      >
                        <span className="font-sans font-bold text-white">{board}</span>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </SlideIn>
              
              <SlideIn direction="right">
                <motion.div 
                  className="bg-white text-[#005EAA] p-8 rounded-sm shadow-2xl"
                  whileHover={{ y: -5 }}
                >
                  <div className="text-5xl font-sans font-black mb-2">Max 15</div>
                  <div className="font-sans text-[#475569]">Students per batch</div>
                </motion.div>
              </SlideIn>
            </div>
          </div>
        </ParallaxHero>

        {/* Subjects */}
        <section className="py-20 sm:py-32 bg-white" data-testid="subjects-section">
          <div className="max-w-7xl mx-auto px-6">
            <FadeInWhenVisible>
              <div className="text-center mb-16">
                <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">
                  Core Subjects
                </span>
                <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A] mb-4">
                  Comprehensive Subject Coverage
                </h2>
                <p className="text-lg font-sans text-[#475569] max-w-2xl mx-auto">
                  Our expert teachers ensure thorough understanding of each subject through 
                  concept-based teaching and regular practice.
                </p>
              </div>
            </FadeInWhenVisible>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8" staggerDelay={0.15}>
              {subjects.map((subject) => (
                <StaggerItem key={subject.name}>
                  <ScaleOnHover>
                    <Card className="bg-[#F8FAFC] border border-[#E2E8F0] p-8 card-hover h-full">
                      <BounceIcon>
                        <div className="bg-[#005EAA]/10 w-16 h-16 rounded-sm flex items-center justify-center mb-6">
                          <subject.icon className="h-8 w-8 text-[#005EAA]" />
                        </div>
                      </BounceIcon>
                      <h3 className="text-xl font-sans font-bold text-[#1A1A1A] mb-3">{subject.name}</h3>
                      <p className="font-sans text-[#475569]">{subject.topics}</p>
                    </Card>
                  </ScaleOnHover>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Curriculum Table */}
        <section className="py-20 sm:py-32 bg-[#F8FAFC]" data-testid="curriculum-section">
          <div className="max-w-5xl mx-auto px-6">
            <FadeInWhenVisible>
              <div className="text-center mb-16">
                <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">
                  Program Structure
                </span>
                <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A]">
                  Classes & Batches
                </h2>
              </div>
            </FadeInWhenVisible>

            <FadeInWhenVisible delay={0.2}>
              <Card className="bg-white border border-[#E2E8F0] overflow-hidden">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-[#005EAA]">
                        <TableHead className="text-white font-sans font-bold">Class</TableHead>
                        <TableHead className="text-white font-sans font-bold">Boards</TableHead>
                        <TableHead className="text-white font-sans font-bold">Subjects</TableHead>
                        <TableHead className="text-white font-sans font-bold">Batch Size</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {curriculum.map((row, index) => (
                        <motion.tr 
                          key={row.class} 
                          className={index % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFC]'}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1 }}
                          whileHover={{ backgroundColor: '#EFF6FF' }}
                        >
                          <TableCell className="font-sans font-semibold text-[#1A1A1A]">{row.class}</TableCell>
                          <TableCell className="font-sans text-[#475569]">{row.boards}</TableCell>
                          <TableCell className="font-sans text-[#475569]">{row.subjects}</TableCell>
                          <TableCell className="font-sans font-semibold text-[#005EAA]">{row.batchSize}</TableCell>
                        </motion.tr>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </Card>
            </FadeInWhenVisible>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 sm:py-32 bg-white watermark-bg" data-testid="features-section">
          <div className="relative z-10 max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <SlideIn direction="left">
                <div>
                  <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">
                    Why Choose Our School Program
                  </span>
                  <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A] mb-8">
                    Personalized Attention for Every Student
                  </h2>

                  <StaggerContainer className="space-y-6" staggerDelay={0.1}>
                    {[
                      { title: "Small Batch Sizes", desc: "Maximum 15 students per batch ensures individual attention" },
                      { title: "Board-Specific Preparation", desc: "Tailored curriculum for CBSE, ICSE, and SSC boards" },
                      { title: "Regular Tests & Assessments", desc: "Weekly tests to track progress and identify weak areas" },
                      { title: "Doubt Clearing Sessions", desc: "Dedicated time slots for clearing doubts and revision" },
                      { title: "Parent-Teacher Meetings", desc: "Regular updates on student performance and progress" },
                      { title: "Comprehensive Study Material", desc: "Well-structured notes and practice papers provided" },
                    ].map((feature, index) => (
                      <StaggerItem key={index}>
                        <motion.div 
                          className="flex items-start space-x-4"
                          whileHover={{ x: 5 }}
                        >
                          <motion.div whileHover={{ scale: 1.2 }}>
                            <CheckCircle className="h-6 w-6 text-[#005EAA] mt-0.5 flex-shrink-0" />
                          </motion.div>
                          <div>
                            <h4 className="font-sans font-bold text-[#1A1A1A]">{feature.title}</h4>
                            <p className="font-sans text-[#475569]">{feature.desc}</p>
                          </div>
                        </motion.div>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                </div>
              </SlideIn>

              <SlideIn direction="right">
                <StaggerContainer className="grid grid-cols-2 gap-6" staggerDelay={0.1}>
                  {[
                    { icon: BookOpen, number: "3", label: "Core Subjects", primary: true },
                    { icon: Users, number: "15", label: "Max Batch Size", primary: false },
                    { icon: Clock, number: "4", label: "Classes Covered", primary: false },
                    { icon: CheckCircle, number: "100%", label: "Concept Clarity", primary: true },
                  ].map((stat, index) => (
                    <StaggerItem key={stat.label}>
                      <ScaleOnHover>
                        <Card className={`p-8 text-center ${stat.primary ? 'bg-[#005EAA] text-white' : 'bg-[#F8FAFC] border border-[#E2E8F0]'}`}>
                          <stat.icon className={`h-10 w-10 mx-auto mb-4 ${stat.primary ? 'opacity-80' : 'text-[#005EAA]'}`} />
                          <div className={`text-3xl font-sans font-black mb-2 ${stat.primary ? '' : 'text-[#005EAA]'}`}>
                            {stat.number}
                          </div>
                          <div className={`font-sans text-sm ${stat.primary ? '' : 'text-[#475569]'}`}>{stat.label}</div>
                        </Card>
                      </ScaleOnHover>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </SlideIn>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-[#1A1A1A]" data-testid="school-cta">
          <FadeInWhenVisible>
            <div className="max-w-4xl mx-auto px-6 text-center">
              <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white mb-6">
                Give Your Child the Academic Advantage
              </h2>
              <p className="text-lg font-sans text-gray-300 mb-8">
                Join Vashi's most trusted coaching classes for school students. Book a free demo today.
              </p>
              <motion.div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link to="/contact" data-testid="school-demo-btn">
                  <ScaleOnHover>
                    <Button className="bg-[#005EAA] text-white font-sans font-semibold px-8 py-4 rounded-sm hover:bg-[#004B87] btn-glow transition-all duration-300">
                      Book Free Demo Class
                    </Button>
                  </ScaleOnHover>
                </Link>
                <a href="tel:+918779606667" data-testid="school-call-btn">
                  <ScaleOnHover>
                    <Button variant="outline" className="bg-transparent text-white font-sans font-semibold border-2 border-white px-8 py-4 rounded-sm hover:bg-white hover:text-[#1A1A1A] transition-all duration-300">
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
