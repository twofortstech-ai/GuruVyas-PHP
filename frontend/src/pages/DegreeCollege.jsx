import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { GraduationCap, BookOpen, Users, CheckCircle, Award, FileText, Calculator, TrendingUp, FlaskConical, Atom } from 'lucide-react';

const STUDENTS_IMG = "https://images.pexels.com/photos/18012459/pexels-photo-18012459.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";

const bcomSubjects = [
  "Financial Accounting",
  "Cost Accounting",
  "Business Economics",
  "Business Law",
  "Auditing",
  "Taxation",
];

const bscSubjects = [
  "Mathematics",
  "Physics",
  "Chemistry",
  "Statistics",
  "Computer Science",
  "Life Sciences",
];

const curriculum = [
  { year: "FY B.Com / B.Sc", university: "Mumbai University", duration: "1 Year", support: "All core subjects" },
  { year: "SY B.Com / B.Sc", university: "Mumbai University", duration: "1 Year", support: "All core subjects" },
  { year: "TY B.Com / B.Sc", university: "Mumbai University", duration: "1 Year", support: "All core subjects" },
];

export const DegreeCollege = () => {
  return (
    <div data-testid="degree-page">
      {/* Hero Section */}
      <section className="relative py-20 sm:py-32 bg-[#005EAA]" data-testid="degree-hero">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-white/80 mb-4 block">
                Degree College
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl tracking-tighter font-black text-white leading-tight mb-6">
                B.Com & B.Sc Tutorials
              </h1>
              <p className="text-lg font-serif text-white/90 leading-relaxed mb-6">
                Advanced tutorials for Mumbai University curriculum. We help degree college students 
                manage complex modules with simplified notes and expert guidance, ensuring academic 
                excellence throughout your undergraduate journey.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-white/10 backdrop-blur px-4 py-2 rounded-sm">
                  <span className="font-sans font-bold text-white">B.Com</span>
                </div>
                <div className="bg-white/10 backdrop-blur px-4 py-2 rounded-sm">
                  <span className="font-sans font-bold text-white">B.Sc</span>
                </div>
                <div className="bg-white/10 backdrop-blur px-4 py-2 rounded-sm">
                  <span className="font-sans font-bold text-white">Mumbai University</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src={STUDENTS_IMG} 
                alt="Degree students" 
                className="rounded-sm shadow-xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-white text-[#005EAA] p-6 rounded-sm shadow-lg">
                <div className="text-3xl font-sans font-black">FY-TY</div>
                <div className="font-sans text-sm text-[#475569]">All Years Covered</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="py-20 sm:py-32 bg-white" data-testid="degree-programs">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">
              Our Programs
            </span>
            <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A] mb-4">
              Comprehensive Degree Support
            </h2>
            <p className="text-lg font-serif text-[#475569] max-w-2xl mx-auto">
              Expert guidance for both B.Com and B.Sc students following Mumbai University curriculum.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* B.Com Card */}
            <Card className="bg-[#F8FAFC] border border-[#E2E8F0] p-8 sm:p-10">
              <div className="flex items-center space-x-4 mb-6">
                <div className="bg-[#005EAA] w-16 h-16 rounded-sm flex items-center justify-center">
                  <Calculator className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-sans font-bold text-[#1A1A1A]">B.Com Tutorials</h3>
                  <p className="font-serif text-[#475569]">Bachelor of Commerce</p>
                </div>
              </div>
              <p className="font-serif text-[#475569] mb-6">
                Comprehensive coaching for all B.Com subjects with focus on conceptual clarity 
                and exam-oriented preparation.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {bcomSubjects.map((subject) => (
                  <div key={subject} className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-[#005EAA]" />
                    <span className="font-sans text-sm text-[#475569]">{subject}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* B.Sc Card */}
            <Card className="bg-[#F8FAFC] border border-[#E2E8F0] p-8 sm:p-10">
              <div className="flex items-center space-x-4 mb-6">
                <div className="bg-[#005EAA] w-16 h-16 rounded-sm flex items-center justify-center">
                  <FlaskConical className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-sans font-bold text-[#1A1A1A]">B.Sc Tutorials</h3>
                  <p className="font-serif text-[#475569]">Bachelor of Science</p>
                </div>
              </div>
              <p className="font-serif text-[#475569] mb-6">
                Expert guidance for B.Sc students with practical lab support and 
                thorough theory preparation.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {bscSubjects.map((subject) => (
                  <div key={subject} className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-[#005EAA]" />
                    <span className="font-sans text-sm text-[#475569]">{subject}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Curriculum Table */}
      <section className="py-20 sm:py-32 bg-[#F8FAFC]" data-testid="degree-curriculum">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">
              Program Structure
            </span>
            <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A]">
              Three-Year Degree Support
            </h2>
          </div>

          <Card className="bg-white border border-[#E2E8F0] overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-[#005EAA]">
                    <TableHead className="text-white font-sans font-bold">Year</TableHead>
                    <TableHead className="text-white font-sans font-bold">University</TableHead>
                    <TableHead className="text-white font-sans font-bold">Duration</TableHead>
                    <TableHead className="text-white font-sans font-bold">Support</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {curriculum.map((row, index) => (
                    <TableRow key={row.year} className={index % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFC]'}>
                      <TableCell className="font-sans font-semibold text-[#1A1A1A]">{row.year}</TableCell>
                      <TableCell className="font-serif text-[#475569]">{row.university}</TableCell>
                      <TableCell className="font-serif text-[#475569]">{row.duration}</TableCell>
                      <TableCell className="font-sans font-semibold text-[#005EAA]">{row.support}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 sm:py-32 bg-white watermark-bg" data-testid="degree-features">
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">
              Why Choose Us
            </span>
            <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A]">
              Simplified Learning for Complex Modules
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: FileText, title: "Simplified Notes", desc: "Complex university modules broken down into easy-to-understand notes" },
              { icon: Award, title: "University Aligned", desc: "100% coverage of Mumbai University syllabus and exam patterns" },
              { icon: Users, title: "Small Batches", desc: "Personal attention with limited batch sizes" },
              { icon: BookOpen, title: "Practical Support", desc: "Lab practicals and project guidance for B.Sc students" },
              { icon: TrendingUp, title: "Exam Strategies", desc: "Tips and techniques for scoring high in university exams" },
              { icon: GraduationCap, title: "Career Guidance", desc: "Support for higher education and career planning" },
            ].map((feature, index) => (
              <Card key={index} className="bg-[#F8FAFC] border border-[#E2E8F0] p-8 card-hover">
                <feature.icon className="h-10 w-10 text-[#005EAA] mb-4" />
                <h3 className="font-sans font-bold text-[#1A1A1A] text-lg mb-2">{feature.title}</h3>
                <p className="font-serif text-[#475569]">{feature.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#1A1A1A]" data-testid="degree-cta">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white mb-6">
            Excel in Your Degree Course
          </h2>
          <p className="text-lg font-serif text-gray-300 mb-8">
            Get expert guidance for B.Com and B.Sc from experienced faculty. Simplified learning for university success.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/contact" data-testid="degree-demo-btn">
              <Button className="bg-[#005EAA] text-white font-sans font-semibold px-8 py-4 rounded-sm hover:bg-[#004B87] btn-glow transition-all duration-300">
                Book Free Demo Class
              </Button>
            </Link>
            <a href="tel:+918779606667" data-testid="degree-call-btn">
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
