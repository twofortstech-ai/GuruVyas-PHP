import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { ArrowRight, Calculator, BookOpen, TrendingUp, FileText, CheckCircle, Briefcase, Users } from 'lucide-react';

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
    <div data-testid="jc-commerce-page">
      {/* Hero Section */}
      <section className="relative py-20 sm:py-32 bg-[#005EAA]" data-testid="jc-commerce-hero">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-white/80 mb-4 block">
                Junior College - Commerce
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl tracking-tighter font-black text-white leading-tight mb-6">
                Commerce Mastery (XI - XII)
              </h1>
              <p className="text-lg font-serif text-white/90 leading-relaxed mb-6">
                Specialized coaching for commerce students with focus on practical application of concepts. 
                Our industry-expert faculty ensures students understand real-world applications while 
                excelling in board examinations.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-white/10 backdrop-blur px-4 py-2 rounded-sm">
                  <span className="font-sans font-bold text-white">Accounts</span>
                </div>
                <div className="bg-white/10 backdrop-blur px-4 py-2 rounded-sm">
                  <span className="font-sans font-bold text-white">Economics</span>
                </div>
                <div className="bg-white/10 backdrop-blur px-4 py-2 rounded-sm">
                  <span className="font-sans font-bold text-white">OC & SP</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src={STUDENTS_IMG} 
                alt="Commerce students" 
                className="rounded-sm shadow-xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-white text-[#005EAA] p-6 rounded-sm shadow-lg">
                <div className="text-3xl font-sans font-black">XI-XII</div>
                <div className="font-sans text-sm text-[#475569]">Commerce Stream</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* USP Banner */}
      <section className="py-12 bg-[#1A1A1A]" data-testid="usp-banner">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center space-x-4">
            <Briefcase className="h-8 w-8 text-[#005EAA]" />
            <p className="text-xl font-sans font-semibold text-white">
              Industry-Expert Faculty Teaching Practical Application of Commerce Concepts
            </p>
          </div>
        </div>
      </section>

      {/* Subjects */}
      <section className="py-20 sm:py-32 bg-white" data-testid="commerce-subjects">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">
              Core Commerce Subjects
            </span>
            <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A] mb-4">
              Specialized Commerce Coaching
            </h2>
            <p className="text-lg font-serif text-[#475569] max-w-2xl mx-auto">
              Comprehensive coverage of all commerce subjects with emphasis on conceptual clarity 
              and practical understanding.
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
      <section className="py-20 sm:py-32 bg-[#F8FAFC]" data-testid="commerce-program">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">
              Program Structure
            </span>
            <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A]">
              Two-Year Commerce Program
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

          {/* Career Paths */}
          <div className="text-center mb-8">
            <h3 className="text-2xl font-sans font-bold text-[#1A1A1A] mb-4">Career Paths After Commerce</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["Chartered Accountancy", "Company Secretary", "MBA", "Banking & Finance", "Business Management", "Cost Accounting", "Civil Services", "Entrepreneurship"].map((career) => (
              <div key={career} className="bg-white border border-[#E2E8F0] p-4 rounded-sm text-center">
                <span className="font-sans text-sm font-medium text-[#475569]">{career}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 sm:py-32 bg-white watermark-bg" data-testid="commerce-features">
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="grid grid-cols-2 gap-6">
              <Card className="bg-[#005EAA] text-white p-8 text-center">
                <Calculator className="h-10 w-10 mx-auto mb-4 opacity-80" />
                <div className="text-3xl font-sans font-black mb-2">4</div>
                <div className="font-sans text-sm">Core Subjects</div>
              </Card>
              <Card className="bg-[#F8FAFC] border border-[#E2E8F0] p-8 text-center">
                <Users className="h-10 w-10 mx-auto mb-4 text-[#005EAA]" />
                <div className="text-3xl font-sans font-black text-[#005EAA] mb-2">15</div>
                <div className="font-sans text-sm text-[#475569]">Max Batch Size</div>
              </Card>
              <Card className="bg-[#F8FAFC] border border-[#E2E8F0] p-8 text-center">
                <Briefcase className="h-10 w-10 mx-auto mb-4 text-[#005EAA]" />
                <div className="text-3xl font-sans font-black text-[#005EAA] mb-2">100%</div>
                <div className="font-sans text-sm text-[#475569]">Practical Focus</div>
              </Card>
              <Card className="bg-[#005EAA] text-white p-8 text-center">
                <TrendingUp className="h-10 w-10 mx-auto mb-4 opacity-80" />
                <div className="text-3xl font-sans font-black mb-2">Expert</div>
                <div className="font-sans text-sm">Industry Faculty</div>
              </Card>
            </div>

            <div>
              <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">
                What Sets Us Apart
              </span>
              <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A] mb-8">
                Practical Commerce Education
              </h2>

              <div className="space-y-6">
                {[
                  { title: "Industry Expert Faculty", desc: "Teachers with real-world commerce experience" },
                  { title: "Practical Application Focus", desc: "Learn how commerce concepts apply in real business scenarios" },
                  { title: "CA/CS Foundation Prep", desc: "Strong foundation for professional courses" },
                  { title: "Case Study Approach", desc: "Real business cases integrated into curriculum" },
                  { title: "Regular Mock Tests", desc: "Board pattern tests with detailed analysis" },
                  { title: "Comprehensive Study Material", desc: "Notes, solved examples, and practice papers" },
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
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#1A1A1A]" data-testid="jc-commerce-cta">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white mb-6">
            Build Your Commerce Career Foundation
          </h2>
          <p className="text-lg font-serif text-gray-300 mb-8">
            Join the best Junior College Commerce coaching in Vashi. Expert guidance for board exams and beyond.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/contact" data-testid="jc-commerce-demo-btn">
              <Button className="bg-[#005EAA] text-white font-sans font-semibold px-8 py-4 rounded-sm hover:bg-[#004B87] btn-glow transition-all duration-300">
                Book Free Demo Class
              </Button>
            </Link>
            <a href="tel:+918779606667" data-testid="jc-commerce-call-btn">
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
