import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { ArrowRight, BookOpen, Users, Clock, CheckCircle, Calculator, FlaskConical, Languages } from 'lucide-react';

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
    <div data-testid="school-page">
      {/* Hero Section */}
      <section className="relative py-20 sm:py-32 bg-[#005EAA]" data-testid="school-hero">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-white/80 mb-4 block">
                School Section
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl tracking-tighter font-black text-white leading-tight mb-6">
                Building Strong Foundations (VII - X)
              </h1>
              <p className="text-lg font-serif text-white/90 leading-relaxed mb-6">
                Expert coaching for CBSE and ICSE board students. Our comprehensive program focuses on 
                developing a strong foundation in Mathematics, Science, and English - the pillars of academic success.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-white/10 backdrop-blur px-4 py-2 rounded-sm">
                  <span className="font-sans font-bold text-white">CBSE Board</span>
                </div>
                <div className="bg-white/10 backdrop-blur px-4 py-2 rounded-sm">
                  <span className="font-sans font-bold text-white">ICSE Board</span>
                </div>
                <div className="bg-white/10 backdrop-blur px-4 py-2 rounded-sm">
                  <span className="font-sans font-bold text-white">SSC Board</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src={STUDENTS_IMG} 
                alt="Students studying" 
                className="rounded-sm shadow-xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-white text-[#005EAA] p-6 rounded-sm shadow-lg">
                <div className="text-3xl font-sans font-black">Max 15</div>
                <div className="font-sans text-sm text-[#475569]">Students per batch</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subjects */}
      <section className="py-20 sm:py-32 bg-white" data-testid="subjects-section">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">
              Core Subjects
            </span>
            <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A] mb-4">
              Comprehensive Subject Coverage
            </h2>
            <p className="text-lg font-serif text-[#475569] max-w-2xl mx-auto">
              Our expert teachers ensure thorough understanding of each subject through 
              concept-based teaching and regular practice.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {subjects.map((subject) => (
              <Card key={subject.name} className="bg-[#F8FAFC] border border-[#E2E8F0] p-8 card-hover">
                <div className="bg-[#005EAA]/10 w-16 h-16 rounded-sm flex items-center justify-center mb-6">
                  <subject.icon className="h-8 w-8 text-[#005EAA]" />
                </div>
                <h3 className="text-xl font-sans font-bold text-[#1A1A1A] mb-3">{subject.name}</h3>
                <p className="font-serif text-[#475569]">{subject.topics}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum Table */}
      <section className="py-20 sm:py-32 bg-[#F8FAFC]" data-testid="curriculum-section">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">
              Program Structure
            </span>
            <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A]">
              Classes & Batches
            </h2>
          </div>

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
                    <TableRow key={row.class} className={index % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFC]'}>
                      <TableCell className="font-sans font-semibold text-[#1A1A1A]">{row.class}</TableCell>
                      <TableCell className="font-serif text-[#475569]">{row.boards}</TableCell>
                      <TableCell className="font-serif text-[#475569]">{row.subjects}</TableCell>
                      <TableCell className="font-sans font-semibold text-[#005EAA]">{row.batchSize}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 sm:py-32 bg-white watermark-bg" data-testid="features-section">
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">
                Why Choose Our School Program
              </span>
              <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A] mb-8">
                Personalized Attention for Every Student
              </h2>

              <div className="space-y-6">
                {[
                  { title: "Small Batch Sizes", desc: "Maximum 15 students per batch ensures individual attention" },
                  { title: "Board-Specific Preparation", desc: "Tailored curriculum for CBSE, ICSE, and SSC boards" },
                  { title: "Regular Tests & Assessments", desc: "Weekly tests to track progress and identify weak areas" },
                  { title: "Doubt Clearing Sessions", desc: "Dedicated time slots for clearing doubts and revision" },
                  { title: "Parent-Teacher Meetings", desc: "Regular updates on student performance and progress" },
                  { title: "Comprehensive Study Material", desc: "Well-structured notes and practice papers provided" },
                ].map((feature, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <CheckCircle className="h-6 w-6 text-[#005EAA] mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-sans font-bold text-[#1A1A1A]">{feature.title}</h4>
                      <p className="font-serif text-[#475569]">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <Card className="bg-[#005EAA] text-white p-8 text-center">
                <BookOpen className="h-10 w-10 mx-auto mb-4 opacity-80" />
                <div className="text-3xl font-sans font-black mb-2">3</div>
                <div className="font-sans text-sm">Core Subjects</div>
              </Card>
              <Card className="bg-[#F8FAFC] border border-[#E2E8F0] p-8 text-center">
                <Users className="h-10 w-10 mx-auto mb-4 text-[#005EAA]" />
                <div className="text-3xl font-sans font-black text-[#005EAA] mb-2">15</div>
                <div className="font-sans text-sm text-[#475569]">Max Batch Size</div>
              </Card>
              <Card className="bg-[#F8FAFC] border border-[#E2E8F0] p-8 text-center">
                <Clock className="h-10 w-10 mx-auto mb-4 text-[#005EAA]" />
                <div className="text-3xl font-sans font-black text-[#005EAA] mb-2">4</div>
                <div className="font-sans text-sm text-[#475569]">Classes Covered</div>
              </Card>
              <Card className="bg-[#005EAA] text-white p-8 text-center">
                <CheckCircle className="h-10 w-10 mx-auto mb-4 opacity-80" />
                <div className="text-3xl font-sans font-black mb-2">100%</div>
                <div className="font-sans text-sm">Concept Clarity</div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#1A1A1A]" data-testid="school-cta">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white mb-6">
            Give Your Child the Academic Advantage
          </h2>
          <p className="text-lg font-serif text-gray-300 mb-8">
            Join Vashi's most trusted coaching classes for school students. Book a free demo today.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/contact" data-testid="school-demo-btn">
              <Button className="bg-[#005EAA] text-white font-sans font-semibold px-8 py-4 rounded-sm hover:bg-[#004B87] btn-glow transition-all duration-300">
                Book Free Demo Class
              </Button>
            </Link>
            <a href="tel:+918779606667" data-testid="school-call-btn">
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
