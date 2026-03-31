import { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { MapPin, Phone, Mail, Clock, CheckCircle } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const grades = [
  "Class VII",
  "Class VIII", 
  "Class IX",
  "Class X",
  "Class XI - Science",
  "Class XI - Commerce",
  "Class XII - Science",
  "Class XII - Commerce",
  "FY B.Com",
  "SY B.Com",
  "TY B.Com",
  "FY B.Sc",
  "SY B.Sc",
  "TY B.Sc",
  "NIOS - Secondary",
  "NIOS - Sr. Secondary",
];

const interests = [
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
  "Accounts",
  "Economics",
  "English",
  "All Subjects",
  "Entrance Exam Prep",
  "Board Exam Prep",
  "Other",
];

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    grade: '',
    area_of_interest: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await axios.post(`${API}/contact`, formData);
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        grade: '',
        area_of_interest: '',
        message: '',
      });
    } catch (err) {
      setError('Failed to submit form. Please try again or call us directly.');
      console.error('Form submission error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div data-testid="contact-page">
      {/* Hero Section */}
      <section className="py-20 sm:py-32 bg-[#005EAA]" data-testid="contact-hero">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-white/80 mb-4 block">
            Contact Us
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl tracking-tighter font-black text-white leading-tight mb-6">
            Get in Touch
          </h1>
          <p className="text-lg font-serif text-white/90 leading-relaxed max-w-2xl mx-auto">
            Ready to start your journey to academic excellence? Contact us for a free demo class 
            or any queries about our programs.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 sm:py-32 bg-white" data-testid="contact-section">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">
                Visit Us
              </span>
              <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A] mb-8">
                Coaching Classes in Vashi, Navi Mumbai
              </h2>

              <div className="space-y-6 mb-8">
                <div className="flex items-start space-x-4">
                  <div className="bg-[#005EAA]/10 w-12 h-12 rounded-sm flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-[#005EAA]" />
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-[#1A1A1A] mb-1">Address</h4>
                    <p className="font-serif text-[#475569]">
                      B2-27/13, Juhu Nagar Rd, opposite Morden College, near Ganga Tower, 
                      Juhu Nagar, Sector-16, Vashi, Navi Mumbai, Maharashtra 400703
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-[#005EAA]/10 w-12 h-12 rounded-sm flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6 text-[#005EAA]" />
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-[#1A1A1A] mb-1">Phone</h4>
                    <a href="tel:+918779606667" className="font-serif text-[#005EAA] hover:underline">
                      +91 8779606667
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-[#005EAA]/10 w-12 h-12 rounded-sm flex items-center justify-center flex-shrink-0">
                    <Mail className="h-6 w-6 text-[#005EAA]" />
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-[#1A1A1A] mb-1">Email</h4>
                    <a href="mailto:info@guruvyasacademy.com" className="font-serif text-[#005EAA] hover:underline">
                      info@guruvyasacademy.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-[#005EAA]/10 w-12 h-12 rounded-sm flex items-center justify-center flex-shrink-0">
                    <Clock className="h-6 w-6 text-[#005EAA]" />
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-[#1A1A1A] mb-1">Working Hours</h4>
                    <p className="font-serif text-[#475569]">
                      Monday - Saturday: 8:00 AM - 8:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>

              {/* Google Map */}
              <Card className="border border-[#E2E8F0] overflow-hidden" data-testid="google-map">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.0676397684585!2d73.0064827!3d19.0688889!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c14e1c8c3e6d%3A0x7a04d90c28b8b7e!2sSector%2016%2C%20Vashi%2C%20Navi%20Mumbai%2C%20Maharashtra%20400703!5e0!3m2!1sen!2sin!4v1704000000000!5m2!1sen!2sin"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Guru Vyas Academy Location"
                ></iframe>
              </Card>

              <div className="mt-4">
                <a 
                  href="https://maps.app.goo.gl/eZNu7gCzCt3bb8dE7" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 text-[#005EAA] font-sans font-medium hover:underline"
                  data-testid="open-maps-link"
                >
                  <MapPin className="h-4 w-4" />
                  <span>Open in Google Maps</span>
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <Card className="bg-[#F8FAFC] border border-[#E2E8F0] p-8 sm:p-10" data-testid="contact-form-card">
                <h3 className="text-2xl font-sans font-bold text-[#1A1A1A] mb-2">
                  Book a Free Demo Class
                </h3>
                <p className="font-serif text-[#475569] mb-8">
                  Fill in your details and we'll get back to you within 24 hours.
                </p>

                {submitted ? (
                  <div className="text-center py-12" data-testid="form-success">
                    <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="h-10 w-10 text-green-600" />
                    </div>
                    <h4 className="text-xl font-sans font-bold text-[#1A1A1A] mb-2">
                      Thank You!
                    </h4>
                    <p className="font-serif text-[#475569] mb-6">
                      Your enquiry has been submitted successfully. We'll contact you shortly.
                    </p>
                    <Button 
                      onClick={() => setSubmitted(false)}
                      className="bg-[#005EAA] text-white"
                    >
                      Submit Another Enquiry
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
                    <div>
                      <Label htmlFor="name" className="font-sans font-medium text-[#1A1A1A]">
                        Full Name *
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        required
                        className="mt-2"
                        data-testid="input-name"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="email" className="font-sans font-medium text-[#1A1A1A]">
                          Email *
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          required
                          className="mt-2"
                          data-testid="input-email"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone" className="font-sans font-medium text-[#1A1A1A]">
                          Phone *
                        </Label>
                        <Input
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 9876543210"
                          required
                          className="mt-2"
                          data-testid="input-phone"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="grade" className="font-sans font-medium text-[#1A1A1A]">
                          Grade/Class *
                        </Label>
                        <Select 
                          value={formData.grade} 
                          onValueChange={(value) => setFormData({ ...formData, grade: value })}
                          required
                        >
                          <SelectTrigger className="mt-2" data-testid="select-grade">
                            <SelectValue placeholder="Select grade" />
                          </SelectTrigger>
                          <SelectContent>
                            {grades.map((grade) => (
                              <SelectItem key={grade} value={grade}>
                                {grade}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="interest" className="font-sans font-medium text-[#1A1A1A]">
                          Area of Interest *
                        </Label>
                        <Select 
                          value={formData.area_of_interest} 
                          onValueChange={(value) => setFormData({ ...formData, area_of_interest: value })}
                          required
                        >
                          <SelectTrigger className="mt-2" data-testid="select-interest">
                            <SelectValue placeholder="Select interest" />
                          </SelectTrigger>
                          <SelectContent>
                            {interests.map((interest) => (
                              <SelectItem key={interest} value={interest}>
                                {interest}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="message" className="font-sans font-medium text-[#1A1A1A]">
                        Message (Optional)
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Any specific questions or requirements?"
                        rows={4}
                        className="mt-2"
                        data-testid="input-message"
                      />
                    </div>

                    {error && (
                      <div className="bg-red-50 text-red-600 p-4 rounded-sm font-sans text-sm" data-testid="form-error">
                        {error}
                      </div>
                    )}

                    <Button 
                      type="submit" 
                      className="w-full bg-[#005EAA] text-white font-sans font-semibold py-4 rounded-sm hover:bg-[#004B87] btn-glow transition-all duration-300"
                      disabled={loading}
                      data-testid="submit-btn"
                    >
                      {loading ? 'Submitting...' : 'Book Free Demo Class'}
                    </Button>

                    <p className="text-center text-sm font-serif text-[#475569]">
                      Or call us directly at{' '}
                      <a href="tel:+918779606667" className="text-[#005EAA] font-semibold hover:underline">
                        +91 8779606667
                      </a>
                    </p>
                  </form>
                )}
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
