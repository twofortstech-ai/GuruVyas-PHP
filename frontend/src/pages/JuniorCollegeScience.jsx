import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { ArrowRight, Atom, FlaskConical, Dna, Calculator, CheckCircle, Target, Award } from 'lucide-react';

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
    <div data-testid="jc-science-page">
      {/* Hero Section */}
      <section className="relative py-20 sm:py-32 bg-[#005EAA]" data-testid="jc-science-hero">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-white/80 mb-4 block">
                Junior College - Science
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl tracking-tighter font-black text-white leading-tight mb-6">
                Science Excellence (XI - XII)
              </h1>
              <p className="text-lg font-serif text-white/90 leading-relaxed mb-6">
                Rigorous preparation for HSC Boards combined with strong foundation building for 
                competitive entrance exams. Our achievement-oriented approach ensures students 
                excel in both board examinations and entrance tests.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-white/10 backdrop-blur px-4 py-2 rounded-sm">
                  <span className="font-sans font-bold text-white">PCM Stream</span>
                </div>
                <div className="bg-white/10 backdrop-blur px-4 py-2 rounded-sm">
                  <span className="font-sans font-bold text-white">PCB Stream</span>
                </div>
                <div className="bg-white/10 backdrop-blur px-4 py-2 rounded-sm">
                  <span className="font-sans font-bold text-white">HSC Board</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src={STUDENTS_IMG} 
                alt="Science students" 
                className="rounded-sm shadow-xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-white text-[#005EAA] p-6 rounded-sm shadow-lg">
                <div className="text-3xl font-sans font-black">XI-XII</div>
                <div className="font-sans text-sm text-[#475569]">Science Stream</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subjects */}
      <section className="py-20 sm:py-32 bg-white" data-testid="jc-subjects-section">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">
              Subject Expertise
            </span>
            <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A] mb-4">
              Comprehensive Science Coaching
            </h2>
            <p className="text-lg font-serif text-[#475569] max-w-2xl mx-auto">
              Expert faculty for each subject ensuring in-depth coverage of HSC syllabus 
              and entrance exam preparation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {subjects.map((subject) => (
              <Card key={subject.name} className="bg-[#F8FAFC] border border-[#E2E8F0] p-6 card-hover">
                <div className="bg-[#005EAA]/10 w-14 h-14 rounded-sm flex items-center justify-center mb-4">
                  <subject.icon className="h-7 w-7 text-[#005EAA]" />
                </div>
                <h3 className="text-lg font-sans font-bold text-[#1A1A1A] mb-2">{subject.name}</h3>
                <p className="font-serif text-[#475569] text-sm">{subject.topics}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Program Structure */}
      <section className="py-20 sm:py-32 bg-[#F8FAFC]" data-testid="program-structure">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">
              Program Structure
            </span>
            <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A]">
              Two-Year Science Program
            </h2>
          </div>

          <Card className="bg-white border border-[#E2E8F0] overflow-hidden mb-12">
            <div className="overflow-x-auto">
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
                    <TableRow key={row.class} className={index % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFC]'}>
                      <TableCell className="font-sans font-semibold text-[#1A1A1A]">{row.class}</TableCell>
                      <TableCell className="font-serif text-[#475569]">{row.stream}</TableCell>
                      <TableCell className="font-serif text-[#475569]">{row.subjects}</TableCell>
                      <TableCell className="font-sans font-semibold text-[#005EAA]">{row.focus}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="bg-white border border-[#E2E8F0] p-8">
              <h3 className="font-sans font-bold text-xl text-[#1A1A1A] mb-4 flex items-center">
                <Target className="h-6 w-6 text-[#005EAA] mr-3" />
                PCM Stream (Physics, Chemistry, Maths)
              </h3>
              <p className="font-serif text-[#475569] mb-4">
                Ideal for students aspiring for Engineering, Architecture, or pure sciences.
              </p>
              <ul className="space-y-2">
                {["JEE Foundation", "CET Preparation", "Board Excellence"].map((item) => (
                  <li key={item} className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-[#005EAA]" />
                    <span className="font-serif text-[#475569]">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="bg-white border border-[#E2E8F0] p-8">
              <h3 className="font-sans font-bold text-xl text-[#1A1A1A] mb-4 flex items-center">
                <Dna className="h-6 w-6 text-[#005EAA] mr-3" />
                PCB Stream (Physics, Chemistry, Biology)
              </h3>
              <p className="font-serif text-[#475569] mb-4">
                Perfect for students aiming for Medical, Pharmacy, or Life Sciences careers.
              </p>
              <ul className="space-y-2">
                {["NEET Foundation", "Medical Entrance Prep", "Board Excellence"].map((item) => (
                  <li key={item} className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-[#005EAA]" />
                    <span className="font-serif text-[#475569]">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="py-20 sm:py-32 bg-white watermark-bg" data-testid="why-choose">
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">
              The Guru Vyas Advantage
            </span>
            <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A]">
              Rigorous & Achievement-Oriented
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Expert Faculty", desc: "Teachers with 15+ years of experience in HSC and entrance exam coaching" },
              { title: "Dual Focus", desc: "Balanced preparation for both board exams and competitive entrances" },
              { title: "Regular Mock Tests", desc: "Weekly tests simulating actual exam patterns and difficulty levels" },
              { title: "Lab Practicals", desc: "Hands-on practical sessions for Physics, Chemistry, and Biology" },
              { title: "Doubt Sessions", desc: "Daily doubt-clearing sessions to ensure concept clarity" },
              { title: "Study Material", desc: "Comprehensive notes, question banks, and previous year papers" },
            ].map((feature, index) => (
              <Card key={index} className="bg-[#F8FAFC] border border-[#E2E8F0] p-6 card-hover">
                <CheckCircle className="h-8 w-8 text-[#005EAA] mb-4" />
                <h3 className="font-sans font-bold text-[#1A1A1A] text-lg mb-2">{feature.title}</h3>
                <p className="font-serif text-[#475569]">{feature.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#1A1A1A]" data-testid="jc-science-cta">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white mb-6">
            Ready to Excel in Science?
          </h2>
          <p className="text-lg font-serif text-gray-300 mb-8">
            Join the best Junior College Science coaching in Vashi. Limited seats available for each batch.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/contact" data-testid="jc-science-demo-btn">
              <Button className="bg-[#005EAA] text-white font-sans font-semibold px-8 py-4 rounded-sm hover:bg-[#004B87] btn-glow transition-all duration-300">
                Book Free Demo Class
              </Button>
            </Link>
            <a href="tel:+918779606667" data-testid="jc-science-call-btn">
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
