import { useState, useEffect } from 'react';
import { Card } from '../components/ui/card';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export const Faculty = () => {
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFaculty = async () => {
      try {
        const response = await axios.get(`${API}/faculty`);
        setFaculty(response.data);
      } catch (error) {
        console.error('Error fetching faculty:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchFaculty();
  }, []);

  return (
    <div data-testid="faculty-page">
      {/* Hero Section */}
      <section className="py-20 sm:py-32 bg-[#005EAA]" data-testid="faculty-hero">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-white/80 mb-4 block">
            Our Team
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl tracking-tighter font-black text-white leading-tight mb-6">
            Meet Our Mentors
          </h1>
          <p className="text-lg font-serif text-white/90 leading-relaxed max-w-2xl mx-auto">
            Our faculty comprises experienced educators who are passionate about nurturing 
            young minds and helping students achieve their academic goals.
          </p>
        </div>
      </section>

      {/* Faculty Grid */}
      <section className="py-20 sm:py-32 bg-white" data-testid="faculty-grid">
        <div className="max-w-7xl mx-auto px-6">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Card key={i} className="bg-[#F8FAFC] border border-[#E2E8F0] p-8 animate-pulse">
                  <div className="w-32 h-32 rounded-full bg-gray-200 mx-auto mb-6"></div>
                  <div className="h-6 bg-gray-200 rounded w-3/4 mx-auto mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-2/3 mx-auto"></div>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {faculty.map((member, index) => (
                <Card 
                  key={member.id} 
                  className="bg-[#F8FAFC] border border-[#E2E8F0] p-8 text-center card-hover"
                  data-testid={`faculty-card-${index}`}
                >
                  <div className="relative mb-6">
                    <img 
                      src={member.image_url} 
                      alt={member.name}
                      className="w-32 h-32 rounded-full object-cover mx-auto border-4 border-[#005EAA]/20"
                    />
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-[#005EAA] text-white px-4 py-1 rounded-full text-xs font-sans font-bold">
                      {member.experience}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-sans font-bold text-[#1A1A1A] mb-1">
                    {member.name}
                  </h3>
                  <p className="text-sm font-sans font-medium text-[#005EAA] mb-3">
                    {member.designation}
                  </p>
                  
                  <div className="border-t border-[#E2E8F0] pt-4 mt-4">
                    <p className="font-serif text-[#475569] text-sm mb-2">
                      <strong className="text-[#1A1A1A]">Specialization:</strong><br />
                      {member.specialization}
                    </p>
                    <p className="font-serif text-[#475569] text-sm">
                      <strong className="text-[#1A1A1A]">Education:</strong><br />
                      {member.education}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-[#F8FAFC]" data-testid="faculty-stats">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "6+", label: "Expert Faculty" },
              { number: "10+", label: "Avg. Years Experience" },
              { number: "15+", label: "Subjects Covered" },
              { number: "5000+", label: "Students Mentored" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl font-sans font-black text-[#005EAA] mb-2">
                  {stat.number}
                </div>
                <div className="font-sans text-sm font-medium text-[#475569] uppercase tracking-wide">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#1A1A1A]" data-testid="faculty-cta">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white mb-6">
            Learn from the Best
          </h2>
          <p className="text-lg font-serif text-gray-300 mb-8">
            Our experienced faculty is ready to guide you towards academic excellence. 
            Book a free demo class to experience our teaching methodology.
          </p>
          <a href="/contact" data-testid="faculty-contact-btn">
            <button className="bg-[#005EAA] text-white font-sans font-semibold px-8 py-4 rounded-sm hover:bg-[#004B87] btn-glow transition-all duration-300">
              Book Free Demo Class
            </button>
          </a>
        </div>
      </section>
    </div>
  );
};
