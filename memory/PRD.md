# Guru Vyas Academy - Corporate Website PRD

## Original Problem Statement
Build a 10-page corporate website for Guru Vyas Academy - an educational coaching institute in Vashi, Navi Mumbai. Design aesthetic: "Professional Academic Elite" using Cobalt Blue (#005EAA) as primary brand color.

## User Personas
1. **Parents** - Looking for quality coaching for their children (Class VII-XII)
2. **Students** - Seeking tutoring support for school, junior college, or degree courses
3. **NIOS Candidates** - Students needing flexible education options
4. **Working Professionals** - Looking to complete education through NIOS

## Core Requirements (Static)
- 10-page marketing website
- Sticky navigation with logo and "Call Now" button
- Hero section with "Mastery Begins Here" tagline
- Stats display (15+ Years, 5000+ Students, 100% Concept Clarity)
- Trust bar with board logos (CBSE, ICSE, MSBSHSE)
- Lead generation contact form
- Google Maps embed
- Floating WhatsApp button
- Mobile responsive design
- Local SEO keywords for Vashi area

## What's Been Implemented (March 31, 2026)

### Pages Completed
1. **Home** - Hero, stats, programs overview, why choose us, testimonials, CTA sections
2. **About Us** - Vision, mission, core pillars, journey timeline
3. **School (VII-X)** - CBSE/ICSE coaching, subjects, curriculum table
4. **Junior College - Science (XI-XII)** - PCM/PCB streams, entrance prep
5. **Junior College - Commerce (XI-XII)** - Accounts, OC, SP, Economics
6. **Degree College** - B.Com & B.Sc tutorials for Mumbai University
7. **NIOS Support** - Registration guidance, TMA help, exam prep
8. **Faculty Profile** - 6 faculty members with expertise
9. **Blog & Resources** - Study tips, career guidance articles
10. **Contact Us** - Lead gen form, Google Maps, contact info
11. **Admin Dashboard** - Lead management (NEW)

### New Features Added (Phase 2)
- **Student Testimonials Section** - 6 real student reviews with carousel
- **Admin Dashboard** (/admin) - Password-protected lead management
- **Email Notifications** - Resend integration ready (needs API key)
- **Lead Status Tracking** - Mark leads as new/contacted/converted/closed

### Technical Stack
- **Frontend**: React 19, React Router, Tailwind CSS, Shadcn UI
- **Backend**: FastAPI with MongoDB
- **Email**: Resend (configured, needs API key)
- **APIs**: /api/contact, /api/faculty, /api/blogs, /api/testimonials, /api/admin/*

### Features Implemented
- Sticky navigation with Programs dropdown
- WhatsApp floating button (linked to +91 8779606667)
- Contact form with validation and database storage
- Responsive design (mobile-first)
- Custom fonts (Montserrat + Merriweather)
- Micro-interactions (hover effects, glow animations)
- Trust bar with education boards

## Prioritized Backlog

### P0 (Critical - Next Phase)
- None pending

### P1 (High Priority - Enhancements)
- Email notification on form submission
- Admin dashboard for contact leads
- Blog article pages with full content
- Student testimonials section

### P2 (Medium Priority)
- Online fee payment integration
- Course schedule/timetable display
- Photo gallery of academy
- Video testimonials

### P3 (Nice to Have)
- Live chat integration
- Student portal login
- Online test series
- Push notifications for updates

## Next Tasks
1. Add email notifications for new contact form submissions
2. Create admin panel to view and manage leads
3. Add more blog articles with SEO content
4. Implement testimonials carousel on homepage
