import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';
import { Button } from '../ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';

const LOGO_URL = "https://customer-assets.emergentagent.com/job_guru-shishya-digital/artifacts/90oioul1_Untitled-1.png";
const PHONE = "+91 8779606667";

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  {
    name: 'Programs',
    submenu: [
      { name: 'School (VII-X)', path: '/school' },
      { name: 'Junior College - Science', path: '/junior-college-science' },
      { name: 'Junior College - Commerce', path: '/junior-college-commerce' },
      { name: 'Degree College', path: '/degree-college' },
      { name: 'NIOS Support', path: '/nios' },
    ]
  },
  { name: 'Faculty', path: '/faculty' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav 
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-white/95 border-b border-[#E2E8F0]/50 transition-all"
      data-testid="navbar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3" data-testid="navbar-logo">
            <img 
              src={LOGO_URL} 
              alt="Guru Vyas Academy" 
              className="h-14 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              link.submenu ? (
                <DropdownMenu key={link.name}>
                  <DropdownMenuTrigger 
                    className="flex items-center space-x-1 font-sans font-medium text-sm text-[#1A1A1A] hover:text-[#005EAA] transition-colors outline-none"
                    data-testid="programs-dropdown"
                  >
                    <span>{link.name}</span>
                    <ChevronDown className="h-4 w-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="bg-white border border-[#E2E8F0] shadow-lg rounded-sm min-w-[200px]">
                    {link.submenu.map((sublink) => (
                      <DropdownMenuItem key={sublink.path} asChild>
                        <Link 
                          to={sublink.path}
                          className={`block px-4 py-2 font-sans text-sm hover:bg-[#F8FAFC] hover:text-[#005EAA] ${isActive(sublink.path) ? 'text-[#005EAA] bg-[#F8FAFC]' : 'text-[#1A1A1A]'}`}
                          data-testid={`nav-${sublink.path.slice(1)}`}
                        >
                          {sublink.name}
                        </Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`font-sans font-medium text-sm transition-colors link-underline ${isActive(link.path) ? 'text-[#005EAA]' : 'text-[#1A1A1A] hover:text-[#005EAA]'}`}
                  data-testid={`nav-${link.path === '/' ? 'home' : link.path.slice(1)}`}
                >
                  {link.name}
                </Link>
              )
            ))}
          </div>

          {/* Call Now Button */}
          <div className="hidden lg:flex items-center">
            <a href={`tel:${PHONE}`} data-testid="call-now-btn">
              <Button className="bg-[#005EAA] text-white font-sans font-semibold px-6 py-2 rounded-sm hover:bg-[#004B87] btn-glow transition-all duration-300 flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>Call Now: {PHONE}</span>
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden p-2 text-[#1A1A1A]"
            onClick={() => setIsOpen(!isOpen)}
            data-testid="mobile-menu-btn"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-[#E2E8F0]" data-testid="mobile-menu">
          <div className="px-4 py-4 space-y-2">
            {navLinks.map((link) => (
              link.submenu ? (
                <div key={link.name}>
                  <button
                    onClick={() => setMobileSubmenu(!mobileSubmenu)}
                    className="w-full flex items-center justify-between px-4 py-3 font-sans font-medium text-[#1A1A1A] hover:bg-[#F8FAFC] rounded-sm"
                  >
                    <span>{link.name}</span>
                    <ChevronDown className={`h-4 w-4 transition-transform ${mobileSubmenu ? 'rotate-180' : ''}`} />
                  </button>
                  {mobileSubmenu && (
                    <div className="pl-4 space-y-1">
                      {link.submenu.map((sublink) => (
                        <Link
                          key={sublink.path}
                          to={sublink.path}
                          onClick={() => setIsOpen(false)}
                          className={`block px-4 py-2 font-sans text-sm rounded-sm ${isActive(sublink.path) ? 'text-[#005EAA] bg-[#F8FAFC]' : 'text-[#475569] hover:text-[#005EAA] hover:bg-[#F8FAFC]'}`}
                        >
                          {sublink.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 font-sans font-medium rounded-sm ${isActive(link.path) ? 'text-[#005EAA] bg-[#F8FAFC]' : 'text-[#1A1A1A] hover:bg-[#F8FAFC]'}`}
                >
                  {link.name}
                </Link>
              )
            ))}
            <a 
              href={`tel:${PHONE}`} 
              className="block mt-4"
              onClick={() => setIsOpen(false)}
            >
              <Button className="w-full bg-[#005EAA] text-white font-sans font-semibold py-3 rounded-sm flex items-center justify-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>Call Now: {PHONE}</span>
              </Button>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};
