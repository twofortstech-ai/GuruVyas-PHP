import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { MapPin, Phone, Mail, Clock, CheckCircle, Send, Loader2, AlertCircle } from 'lucide-react';
import { 
  FadeInWhenVisible, 
  StaggerContainer, 
  StaggerItem,
  ScaleOnHover,
  PageTransition,
  SlideIn
} from '../components/animations/AnimationComponents';

// ============================================================
// GOOGLE SHEETS INTEGRATION
// Replace the URL below with your deployed Google Apps Script URL.
// Follow the setup guide in GOOGLE_SHEETS_SETUP.md
// ============================================================
const GOOGLE_SCRIPT_URL = "YOUR_GOOGLE_APPS_SCRIPT_URL_HERE";

const grades = [
  "Class VII", "Class VIII", "Class IX", "Class X",
  "Class XI - Science", "Class XI - Commerce",
  "Class XII - Science", "Class XII - Commerce",
  "FY B.Com", "SY B.Com", "TY B.Com",
  "FY B.Sc", "SY B.Sc", "TY B.Sc",
  "NIOS - Secondary", "NIOS - Sr. Secondary",
];

const interests = [
  "Mathematics", "Physics", "Chemistry", "Biology",
  "Accounts", "Economics", "English", "All Subjects",
  "Entrance Exam Prep", "Board Exam Prep", "Other",
];

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', grade: '', area_of_interest: '', message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const isGoogleSheetsConfigured = GOOGLE_SCRIPT_URL !== "YOUR_GOOGLE_APPS_SCRIPT_URL_HERE";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (isGoogleSheetsConfigured) {
      try {
        await fetch(GOOGLE_SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            grade: formData.grade,
            area_of_interest: formData.area_of_interest,
            message: formData.message || 'N/A',
            timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
          }),
        });
        setSubmitted(true);
        setFormData({ name: '', email: '', phone: '', grade: '', area_of_interest: '', message: '' });
      } catch {
        setError('Something went wrong. Please try calling us directly.');
      }
    } else {
      // Fallback: mailto link if Google Script URL not configured
      const subject = `New Enquiry from ${formData.name} - ${formData.grade}`;
      const body = `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nGrade: ${formData.grade}\nArea of Interest: ${formData.area_of_interest}\nMessage: ${formData.message || 'N/A'}`;
      window.location.href = `mailto:guruvyasacademy@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setSubmitted(true);
    }

    setLoading(false);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <PageTransition>
      <div data-testid="contact-page">
        {/* Hero Section */}
        <section className="py-20 sm:py-32 bg-[#005EAA]" data-testid="contact-hero">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <motion.span 
              className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-white/80 mb-4 block"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Contact Us
            </motion.span>
            <motion.h1 
              className="text-4xl sm:text-5xl lg:text-6xl tracking-tighter font-black text-white leading-tight mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Get in Touch
            </motion.h1>
            <motion.p 
              className="text-lg font-sans text-white/90 leading-relaxed max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Ready to start your journey to academic excellence? Contact us for a free demo class 
              or any queries about our programs.
            </motion.p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20 sm:py-32 bg-white" data-testid="contact-section">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Contact Info */}
              <SlideIn direction="left">
                <div>
                  <span className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-[#005EAA] mb-4 block">
                    Visit Us
                  </span>
                  <h2 className="text-3xl sm:text-4xl tracking-tight font-bold text-[#1A1A1A] mb-8">
                    Coaching Classes in Vashi, Navi Mumbai
                  </h2>

                  <StaggerContainer className="space-y-6 mb-8" staggerDelay={0.1}>
                    {[
                      { icon: MapPin, title: "Address", content: "B2-27/13, Juhu Nagar Rd, opposite Morden College, near Ganga Tower, Juhu Nagar, Sector-16, Vashi, Navi Mumbai, Maharashtra 400703" },
                      { icon: Phone, title: "Phone", content: "+91 8779606667", link: "tel:+918779606667" },
                      { icon: Mail, title: "Email", content: "guruvyasacademy@gmail.com", link: "mailto:guruvyasacademy@gmail.com" },
                      { icon: Clock, title: "Working Hours", content: "Monday - Saturday: 8:00 AM - 8:00 PM\nSunday: Closed" },
                    ].map((item, index) => (
                      <StaggerItem key={item.title}>
                        <motion.div 
                          className="flex items-start space-x-4"
                          whileHover={{ x: 5 }}
                        >
                          <motion.div 
                            className="bg-[#005EAA]/10 w-12 h-12 rounded-sm flex items-center justify-center flex-shrink-0"
                            whileHover={{ scale: 1.1, rotate: 5 }}
                          >
                            <item.icon className="h-6 w-6 text-[#005EAA]" />
                          </motion.div>
                          <div>
                            <h4 className="font-sans font-bold text-[#1A1A1A] mb-1">{item.title}</h4>
                            {item.link ? (
                              <a href={item.link} className="font-sans text-[#005EAA] hover:underline">
                                {item.content}
                              </a>
                            ) : (
                              <p className="font-sans text-[#475569] whitespace-pre-line">{item.content}</p>
                            )}
                          </div>
                        </motion.div>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>

                  {/* Google Map */}
                  <FadeInWhenVisible delay={0.3}>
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
                  </FadeInWhenVisible>

                  <motion.div 
                    className="mt-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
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
                  </motion.div>
                </div>
              </SlideIn>

              {/* Contact Form */}
              <SlideIn direction="right">
                <Card className="bg-[#F8FAFC] border border-[#E2E8F0] p-8 sm:p-10" data-testid="contact-form-card">
                  <h3 className="text-2xl font-sans font-bold text-[#1A1A1A] mb-2">
                    Book a Free Demo Class
                  </h3>
                  <p className="font-sans text-[#475569] mb-8">
                    Fill in your details and we'll get back to you within 24 hours.
                  </p>

                  {submitted ? (
                    <motion.div 
                      className="text-center py-12" 
                      data-testid="form-success"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ type: 'spring' }}
                    >
                      <motion.div 
                        className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: 'spring' }}
                      >
                        <CheckCircle className="h-10 w-10 text-green-600" />
                      </motion.div>
                      <h4 className="text-xl font-sans font-bold text-[#1A1A1A] mb-2">
                        Thank You!
                      </h4>
                      <p className="font-sans text-[#475569] mb-6">
                        {isGoogleSheetsConfigured
                          ? "Your enquiry has been submitted successfully. We'll get back to you within 24 hours."
                          : "Your email client should have opened. Please send the email to complete your enquiry."}
                      </p>
                      <Button onClick={() => { setSubmitted(false); setError(''); }} className="bg-[#005EAA] text-white">
                        Submit Another Enquiry
                      </Button>
                    </motion.div>
                  ) : (
                    <motion.form 
                      onSubmit={handleSubmit} 
                      className="space-y-6" 
                      data-testid="contact-form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      <motion.div whileHover={{ scale: 1.01 }}>
                        <Label htmlFor="name" className="font-sans font-medium text-[#1A1A1A]">Full Name *</Label>
                        <Input id="name" name="name" value={formData.name} onChange={handleChange} placeholder="Enter your full name" required className="mt-2" data-testid="input-name" />
                      </motion.div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <motion.div whileHover={{ scale: 1.01 }}>
                          <Label htmlFor="email" className="font-sans font-medium text-[#1A1A1A]">Email *</Label>
                          <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="your@email.com" required className="mt-2" data-testid="input-email" />
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.01 }}>
                          <Label htmlFor="phone" className="font-sans font-medium text-[#1A1A1A]">Phone *</Label>
                          <Input id="phone" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 9876543210" required className="mt-2" data-testid="input-phone" />
                        </motion.div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="grade" className="font-sans font-medium text-[#1A1A1A]">Grade/Class *</Label>
                          <Select value={formData.grade} onValueChange={(value) => setFormData({ ...formData, grade: value })} required>
                            <SelectTrigger className="mt-2" data-testid="select-grade"><SelectValue placeholder="Select grade" /></SelectTrigger>
                            <SelectContent>
                              {grades.map((grade) => (<SelectItem key={grade} value={grade}>{grade}</SelectItem>))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="interest" className="font-sans font-medium text-[#1A1A1A]">Area of Interest *</Label>
                          <Select value={formData.area_of_interest} onValueChange={(value) => setFormData({ ...formData, area_of_interest: value })} required>
                            <SelectTrigger className="mt-2" data-testid="select-interest"><SelectValue placeholder="Select interest" /></SelectTrigger>
                            <SelectContent>
                              {interests.map((interest) => (<SelectItem key={interest} value={interest}>{interest}</SelectItem>))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <motion.div whileHover={{ scale: 1.01 }}>
                        <Label htmlFor="message" className="font-sans font-medium text-[#1A1A1A]">Message (Optional)</Label>
                        <Textarea id="message" name="message" value={formData.message} onChange={handleChange} placeholder="Any specific questions or requirements?" rows={4} className="mt-2" data-testid="input-message" />
                      </motion.div>

                      {error && (
                        <motion.div 
                          className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-sm flex items-start space-x-3"
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          data-testid="form-error"
                        >
                          <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                          <p className="font-sans text-sm">{error}</p>
                        </motion.div>
                      )}

                      <ScaleOnHover>
                        <Button 
                          type="submit" 
                          className="w-full bg-[#005EAA] text-white font-sans font-semibold py-4 rounded-sm hover:bg-[#004B87] btn-glow transition-all duration-300" 
                          data-testid="submit-btn"
                          disabled={loading}
                        >
                          {loading ? (
                            <>
                              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                              Submitting...
                            </>
                          ) : (
                            <>
                              <Send className="w-4 h-4 mr-2" />
                              Send Enquiry
                            </>
                          )}
                        </Button>
                      </ScaleOnHover>

                      <p className="text-center text-sm font-sans text-[#475569]">
                        Or call us directly at{' '}
                        <a href="tel:+918779606667" className="text-[#005EAA] font-semibold hover:underline">+91 8779606667</a>
                      </p>
                    </motion.form>
                  )}
                </Card>
              </SlideIn>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};
