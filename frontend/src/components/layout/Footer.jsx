import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Youtube, Linkedin } from 'lucide-react';

const LOGO_URL = "https://customer-assets.emergentagent.com/job_guru-shishya-digital/artifacts/90oioul1_Untitled-1.png";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1A1A1A] text-white" data-testid="footer">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <img 
              src={LOGO_URL} 
              alt="Guru Vyas Academy" 
              className="h-16 w-auto bg-white rounded-lg p-2"
            />
            <p className="font-serif text-gray-400 leading-relaxed">
              Vashi's Premier Tutorial for Schooling, Junior College, and Degree Excellence. Building futures since 2009.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-[#005EAA] transition-colors" data-testid="social-facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#005EAA] transition-colors" data-testid="social-instagram">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#005EAA] transition-colors" data-testid="social-youtube">
                <Youtube className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#005EAA] transition-colors" data-testid="social-linkedin">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-sans font-bold text-lg mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: 'About Us', path: '/about' },
                { name: 'School (VII-X)', path: '/school' },
                { name: 'Junior College', path: '/junior-college-science' },
                { name: 'Degree College', path: '/degree-college' },
                { name: 'NIOS Support', path: '/nios' },
                { name: 'Contact Us', path: '/contact' },
              ].map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path}
                    className="font-sans text-gray-400 hover:text-[#005EAA] transition-colors"
                    data-testid={`footer-link-${link.path.slice(1)}`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-sans font-bold text-lg mb-6 text-white">Our Programs</h4>
            <ul className="space-y-3">
              {[
                'CBSE Coaching',
                'ICSE Coaching',
                'HSC Science',
                'HSC Commerce',
                'B.Com Tutorials',
                'B.Sc Tutorials',
              ].map((program) => (
                <li key={program}>
                  <span className="font-sans text-gray-400">{program}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-sans font-bold text-lg mb-6 text-white">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-[#005EAA] mt-1 flex-shrink-0" />
                <span className="font-sans text-gray-400 text-sm">
                  B2-27/13, Juhu Nagar Rd, opposite Morden College, near Ganga Tower, Juhu Nagar, Sector-16, Vashi, Navi Mumbai, Maharashtra 400703
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-[#005EAA] flex-shrink-0" />
                <a href="tel:+918779606667" className="font-sans text-gray-400 hover:text-[#005EAA] transition-colors">
                  +91 8779606667
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-[#005EAA] flex-shrink-0" />
                <a href="mailto:info@guruvyasacademy.com" className="font-sans text-gray-400 hover:text-[#005EAA] transition-colors">
                  info@guruvyasacademy.com
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-[#005EAA] flex-shrink-0" />
                <span className="font-sans text-gray-400 text-sm">
                  Mon - Sat: 8:00 AM - 8:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="font-sans text-sm text-gray-500">
              © {currentYear} Guru Vyas Academy. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link to="/privacy" className="font-sans text-sm text-gray-500 hover:text-[#005EAA] transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="font-sans text-sm text-gray-500 hover:text-[#005EAA] transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
