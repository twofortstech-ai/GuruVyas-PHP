# Guru Vyas Academy - Corporate Website PRD

## Original Problem Statement
Build a 10-page corporate website for Guru Vyas Academy - an educational coaching institute in Vashi, Navi Mumbai. Design aesthetic: "Professional Academic Elite" using Cobalt Blue (#005EAA) as primary brand color. Deployed as a **static site** for cPanel hosting.

## User Personas
1. **Parents** - Looking for quality coaching for their children (Class VII-XII)
2. **Students** - Seeking tutoring support for school, junior college, or degree courses
3. **NIOS Candidates** - Students needing flexible education options
4. **Working Professionals** - Looking to complete education through NIOS

## Core Requirements
- 10-page marketing website (static, no backend)
- Sticky navigation with logo and "Call Now" button
- Hero section with "Mastery Begins Here" tagline
- Stats display (15+ Years, 5000+ Students, 100% Concept Clarity)
- Trust bar with board logos (CBSE, ICSE, MSBSHSE)
- Contact form via mailto: link
- Google Maps embed
- Floating WhatsApp button
- Mobile responsive design
- Local SEO keywords for Vashi area
- Animations: parallax, stagger, counter, scale-on-hover

## Technical Stack
- **Frontend**: React 19, React Router, Tailwind CSS, Shadcn UI, Framer Motion
- **Font**: Poppins
- **Hosting**: Static site (cPanel compatible)
- **Build**: CRA + Craco → `yarn build` → `/app/frontend/build/`

## What's Been Implemented

### Pages (All Static - No API Dependencies)
1. Home - Hero, stats, programs overview, testimonials, CTA
2. About Us - Vision, mission, core pillars, journey timeline
3. School (VII-X) - CBSE/ICSE coaching details
4. Junior College - Science (XI-XII) - PCM/PCB streams
5. Junior College - Commerce (XI-XII) - Accounts, OC, SP, Economics
6. Degree College - B.Com & B.Sc tutorials
7. NIOS Support - Registration, TMA help, exam prep
8. Faculty Profile - 6 faculty members with expertise
9. Blog & Resources - 3 study articles
10. Contact Us - mailto: form, Google Maps, contact info

### Key Features
- Sticky navigation with Programs dropdown
- WhatsApp floating button (+91 8779606667)
- Contact form → mailto:guruvyasacademy@gmail.com
- Responsive design (mobile-first)
- Poppins font throughout
- Smooth animations (parallax, stagger, counter, scale-on-hover)
- .htaccess file for cPanel Apache routing

### Static Site Conversion (April 1, 2026)
- Removed Admin dashboard and route
- Removed axios dependency
- All data hardcoded (faculty, blog, testimonials)
- Contact form POSTs to `contact-handler.php` (PHP on cPanel)
  - Saves enquiries to `enquiries.csv`
  - Sends email notification to guruvyasacademy@gmail.com
- Production build generated: `/app/frontend/build/`
- Zip file: `/app/frontend/guru-vyas-academy-static.zip` (~207KB)
- Build includes: index.html, .htaccess, contact-handler.php, static/css, static/js

## cPanel Deployment Instructions
1. Download the `build` folder contents (or the zip file)
2. Upload all files to `public_html/` on cPanel
3. Ensure `.htaccess` file is present for routing
4. All routes will work with client-side React Router

## Completed Tasks
- [x] 10-page React website
- [x] Poppins font + animations (scroll, stagger, parallax)
- [x] Static site conversion (removed all backend dependencies)
- [x] Production build generated
- [x] .htaccess for cPanel Apache routing
- [x] Testing: 100% pass rate on all pages

## Backlog (Future Enhancements)
- P2: Photo gallery of academy
- P2: Video testimonials
- P3: Online fee payment integration
- P3: Course schedule/timetable display
