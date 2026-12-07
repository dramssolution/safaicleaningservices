/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, ReactNode, FormEvent, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useParams, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useMotionValue, useTransform, animate, useInView } from 'motion/react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Globe, 
  CheckCircle2, 
  ShieldCheck, 
  Calendar, 
  ArrowRight, 
  Menu, 
  X, 
  Star, 
  MessageSquare,
  Clock,
  Award,
  Handshake,
  Quote,
  Leaf,
  Home,
  Briefcase,
  Key,
  HardHat,
  Waves,
  Utensils,
  Truck,
  Droplets,
  Plus,
  Minus,
  ChevronLeft,
  ChevronRight,
  Target,
  Eye,
  ArrowLeft,
  ArrowUp,
  Facebook,
  Instagram,
  Linkedin,
  Sparkles,
  RefreshCw,
  Bed,
  Bath
} from 'lucide-react';

// --- Types ---
interface Service {
  id: string;
  slug: string;
  title: string;
  description: string;
  icon: ReactNode;
  image: string;
  longDescription: string;
  tasks: string[];
}

interface Review {
  id: number;
  name: string;
  role: string;
  text: string;
  initials: string;
}

interface Area {
  name: string;
  sub: string;
}

interface WordPressService {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  tasks: string[];
  image: string;
}

interface WordPressData {
  logo: string;
  enquiryUrl: string;
  services: WordPressService[];
  policies: Record<string, {title: string; html: string}>;
  sitePages?: Record<string, {title: string; url: string}>;
}

const wpDataElement = document.getElementById('safai-wordpress-data');
const wordpress: WordPressData | null = wpDataElement?.textContent
  ? JSON.parse(wpDataElement.textContent)
  : null;

const fallbackLogo = 'https://lh3.googleusercontent.com/d/1oqrH_J7XjUrjcAS70wnbBB0Mt4dqjQSO';
const quoteUrl = wordpress?.sitePages?.contact?.url;
const servicesUrl = wordpress?.sitePages?.services?.url;
const coverageUrl = wordpress?.sitePages?.coverage?.url;

const siteLogo = wordpress?.logo || fallbackLogo;

// --- Data ---
const originalServices: Service[] = [
  {
    id: '01',
    slug: 'home-deep-cleaning',
    title: 'Home Deep Cleaning',
    description: 'Detailed cleaning of rooms, surfaces and fixtures in your home.',
    longDescription: 'A deeper clean for kitchens, bathrooms and living areas. We agree the rooms, surfaces and tasks with you before booking.',
    icon: <Home className="w-5 h-5" />,
    image: 'https://lh3.googleusercontent.com/d/1CdNqTU9BsZbyh5GMN5SQ0c2n4ZMzXwPs',
    tasks: [
      'Dusting and wiping all surfaces, including skirting boards and door frames',
      'Deep cleaning of kitchen appliances (oven, microwave, fridge exterior)',
      'Sanitizing and descaling bathrooms (toilets, showers, baths, sinks)',
      'Vacuuming and mopping all floors',
      'Interior window cleaning and frame wiping',
      'Cobweb removal from ceilings and corners'
    ]
  },
  {
    id: '02',
    slug: 'office-workplace-cleaning',
    title: 'Office & Workplace Cleaning',
    description: 'Cleaning for offices, shared workspaces and commercial premises.',
    longDescription: 'Discuss the size of your workplace, access arrangements and preferred cleaning schedule. The quotation sets out the agreed rooms and tasks.',
    icon: <Briefcase className="w-5 h-5" />,
    image: 'https://lh3.googleusercontent.com/d/1XqG5ALpQW89PKe60NCiEShD6wLODrG69',
    tasks: [
      'Emptying bins and replacing liners',
      'Sanitizing desks, phones, and high-touch areas',
      'Cleaning and restocking washrooms',
      'Vacuuming carpets and mopping hard floors',
      'Kitchen/breakroom cleaning (surfaces, sinks, microwaves)',
      'Dusting monitors, keyboards, and office equipment'
    ]
  },
  {
    id: '03',
    slug: 'end-of-tenancy-cleaning',
    title: 'End-of-Tenancy Cleaning',
    description: 'Detailed cleaning for tenants, landlords and letting agents at the end of a tenancy.',
    longDescription: 'Moving out can be stressful. Our end-of-tenancy service covers the agreed property checklist. Cleaning is one part of a tenancy inspection. Deposit decisions are made under your tenancy agreement.',
    icon: <Key className="w-5 h-5" />,
    image: 'https://lh3.googleusercontent.com/d/16aPJRjwh3sKCPv0jLkCNDqzB60N9qCu6',
    tasks: [
      'Deep cleaning of all kitchen appliances (including oven interior)',
      'Intensive bathroom descaling and sanitization',
      'Washing all painted surfaces (doors, skirting boards)',
      'Inside window cleaning',
      'Thorough vacuuming and hard floor washing',
      'Cleaning inside all cupboards and wardrobes'
    ]
  },
  {
    id: '04',
    slug: 'post-construction-clean',
    title: 'Post-Construction Clean',
    description: 'Cleaning of dust and residue after building or renovation work.',
    longDescription: 'We assess the site, access and remaining residue before agreeing the clean. Hazardous materials, heavy waste removal and specialist treatments must be discussed separately.',
    icon: <HardHat className="w-5 h-5" />,
    image: 'https://lh3.googleusercontent.com/d/1v9BZ1jTJbaLdxmdvg_x6JVEv8JK4cPMa',
    tasks: [
      'Removal of fine construction dust from all surfaces',
      'Cleaning paint splatters and adhesive residue',
      'Deep cleaning of all newly installed fixtures and fittings',
      'Washing interior windows to remove plaster and dust',
      'Vacuuming and mopping all floors to remove building residue',
      'Wiping down walls and ceilings'
    ]
  },
  {
    id: '05',
    slug: 'carpet-upholstery-cleaning',
    title: 'Carpet & Upholstery Cleaning',
    description: 'Cleaning enquiries for carpets, rugs and upholstered furniture.',
    longDescription: 'The cleaning method depends on the fabric, condition and care instructions. We discuss suitability and expected results before treatment. Stain removal results vary.',
    icon: <Waves className="w-5 h-5" />,
    image: 'https://lh3.googleusercontent.com/d/1l-BFQ9_7fFtk6lCZmg9CZlpipoYcDH70',
    tasks: [
      'Pre-inspection and material identification',
      'Thorough pre-vacuuming',
      'Pre-treatment of spots and heavy traffic areas',
      'Hot water extraction (steam cleaning)',
      'Odor neutralization and deodorizing',
      'Grooming of carpet pile for faster drying'
    ]
  },
  {
    id: '06',
    slug: 'hotel-hospitality-cleaning',
    title: 'Hotel & Hospitality Cleaning',
    description: 'Room and shared-area cleaning enquiries for hotels and hospitality premises.',
    longDescription: 'Discuss guest-room turnover, shared spaces and access times with us. The cleaning schedule and included tasks are agreed in the quotation.',
    icon: <Utensils className="w-5 h-5" />,
    image: 'https://lh3.googleusercontent.com/d/1xFtKkdwDBBivj1Zw51Jl0hITi-bXoUG0',
    tasks: [
      'Daily room turnover and bed making',
      'Deep cleaning of en-suite bathrooms',
      'Public area maintenance (lobbies, corridors, elevators)',
      'Restaurant and dining area sanitization',
      'Carpet care and hard floor maintenance',
      'Restocking of guest amenities'
    ]
  },
  {
    id: '07',
    slug: 'kitchen-bathroom-deep-clean',
    title: 'Kitchen & Bathroom Deep Clean',
    description: 'Focused cleaning of kitchen and bathroom surfaces, fixtures and appliances.',
    longDescription: 'We agree the surfaces, appliances and cleaning tasks with you. Please tell us about delicate finishes, damaged seals or product restrictions before booking.',
    icon: <Droplets className="w-5 h-5" />,
    image: 'https://lh3.googleusercontent.com/d/13yF-744n_G1kLw0jJp1YHSV8MKI22j1B',
    tasks: [
      'Intensive degreasing of kitchen surfaces and extractor fans',
      'Deep cleaning of oven, microwave, and fridge interiors',
      'Descaling of shower heads, taps, and tiles',
      'Grout cleaning and whitening',
      'Sanitization of toilets, bidets, and sinks',
      'Polishing of all chrome and glass fixtures'
    ]
  },
  {
    id: '08',
    slug: 'move-in-move-out-cleaning',
    title: 'Move-In / Move-Out Cleaning',
    description: 'Cleaning for an empty property before or after a move.',
    longDescription: 'We agree a room-by-room checklist for the property. Please tell us about appliance interiors, cupboards, windows and access requirements when requesting a quote.',
    icon: <Truck className="w-5 h-5" />,
    image: 'https://lh3.googleusercontent.com/d/1mI1TIPoGN34P4b2EeiOKAkSuK_UKMfeI',
    tasks: [
      'Comprehensive cleaning of all rooms (empty property)',
      'Inside and outside cleaning of all cabinets and drawers',
      'Deep cleaning of kitchen appliances',
      'Full bathroom sanitization and descaling',
      'Washing of all woodwork (doors, frames, skirting)',
      'Thorough vacuuming and mopping of all floors'
    ]
  },
  {
    id: '09',
    slug: 'water-tank-cleaning',
    title: 'Water Tank Cleaning',
    description: 'Water storage tank cleaning enquiries, subject to assessment.',
    longDescription: 'Contact us to discuss the tank type, access and cleaning requirements. Any disinfection, sampling or specialist assessment must be agreed in the quotation.',
    icon: <Waves className="w-5 h-5" />,
    image: 'https://lh3.googleusercontent.com/d/1DLVv2nMfhxu9KElxbQMp8uLJ_QlRwxEX',
    tasks: [
      'Full visual inspection and condition report',
      'Draining and physical cleaning of tank interior',
      'Removal of sludge, scale, and biofilm',
      'Chemical disinfection (chlorination)',
      'System flushing and water testing',
      'Reporting and any specialist documentation agreed in the quotation'
    ]
  }
];

const SERVICES: Service[] = wordpress?.services.map((service, index) => {
  const original = originalServices.find(({slug}) => slug === service.slug);
  return {
    id: original?.id || String(index + 1),
    slug: service.slug,
    title: service.title,
    description: service.description || original?.description || '',
    longDescription: service.longDescription || original?.longDescription || '',
    tasks: service.tasks,
    image: service.image || original?.image || '',
    icon: original?.icon || <Sparkles className="w-5 h-5" />,
  };
}) || originalServices;

const REVIEWS: Review[] = [
  {
    id: 1,
    name: 'James Mitchell',
    role: 'Operations Manager · London EC1',
    text: 'Safai Services transformed our office. The team arrived promptly, worked efficiently, and left everything spotless. Our staff noticed the difference immediately. Highly recommended.',
    initials: 'JM'
  },
  {
    id: 2,
    name: 'Sarah Rahman',
    role: 'Residential Client · North London',
    text: 'Booked an end-of-tenancy clean and got my full deposit back without a single issue. The attention to detail was exceptional — even the oven and grout were immaculate. Will use again.',
    initials: 'SR'
  },
  {
    id: 3,
    name: 'David Patel',
    role: 'Hotel Manager · Central London',
    text: 'We use Safai for our hotel housekeeping on an ongoing basis. The consistency and professionalism are outstanding. Our guest review scores have improved noticeably since switching.',
    initials: 'DP'
  },
  {
    id: 4,
    name: 'Aisha Malik',
    role: 'Clinic Manager · Harley Street',
    text: 'Medical-grade cleaning requires specific protocols, and Safai Services has exceeded our expectations. Their staff is well-trained, disciplined, and very professional.',
    initials: 'AM'
  },
  {
    id: 5,
    name: 'Robert Finch',
    role: 'Property Developer · Milton Keynes',
    text: 'Their after-builders cleaning service is brilliant. They managed to clear all the dust and debris from our multi-unit project in record time. Professional and reliable.',
    initials: 'RF'
  },
  {
    id: 6,
    name: 'Elena Sokolova',
    role: 'Restaurant Owner · Birmingham',
    text: 'Hygiene is everything in a kitchen. Safai deep cleans our ventilation and prep areas monthly. They are thorough, reliable and understand the industry standards very well.',
    initials: 'ES'
  }
];

const AREAS: Area[] = [
  { name: 'London', sub: 'All Boroughs' },
  { name: 'Luton', sub: 'Bedfordshire' },
  { name: 'Bedford', sub: 'Bedfordshire' },
  { name: 'Milton Keynes', sub: 'Buckinghamshire' },
  { name: 'Northampton', sub: 'Northamptonshire' },
  { name: 'Coventry', sub: 'West Midlands' },
  { name: 'Birmingham', sub: 'West Midlands' },
  { name: 'Kettering', sub: 'Northamptonshire' },
  { name: 'Towcester', sub: 'Northamptonshire' }
];

const TICKER_ITEMS = [
  'Professional Cleaning Services',
  'London & UK Wide',
  'Residential & Commercial',
  'Cleaning Plans',
  'Home & Workplace Cleaning',
  'Agreed Cleaning Scope',
  'Eco-Friendly Products',
  'Free No-Obligation Quotes'
];

// --- Components ---

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const pageLinks = wordpress?.sitePages ? [
    ['Home', '/'],
    ['Services', wordpress.sitePages.services?.url],
    ['About', wordpress.sitePages.about?.url],
    ['Coverage', wordpress.sitePages.coverage?.url],
    ['FAQ', wordpress.sitePages.faq?.url],
    ['Testimonials', wordpress.sitePages.testimonials?.url],
    ['Contact', wordpress.sitePages.contact?.url],
  ].filter((entry): entry is [string, string] => Boolean(entry[1])) : null;

  const NavLink = ({ href, children, className, onClick }: { href: string, children: ReactNode, className?: string, onClick?: () => void }) => {
    if (!href.startsWith('#') || isHome) {
      return (
        <a href={href} className={className} onClick={onClick}>
          {children}
        </a>
      );
    }
    return (
      <Link to={`/${href}`} className={className} onClick={onClick}>
        {children}
      </Link>
    );
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white border-b border-gray-200'}`}>
      <div className="container mx-auto px-6">
        <nav className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3 group" aria-label="Safai Cleaning Services Ltd home">
            {wordpress?.logo ? (
              <img src={siteLogo} alt="Safai Cleaning Services Ltd" className="w-36 xl:w-48 h-auto" />
            ) : <>
            <div className="w-12 h-12 overflow-hidden rounded-full flex items-center justify-center transition-transform group-hover:scale-110 border border-gray-200">
              <img 
                src={fallbackLogo}
                alt="Safai Services Logo" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="hidden sm:block">
              <div className="font-serif text-xl font-bold text-brand-blue-deep leading-tight">Safai Services</div>
              <div className="text-base tracking-[0.2em] uppercase text-brand-green-sage font-semibold">Ltd · London</div>
            </div>
            </>}
          </Link>

          <ul className="hidden xl:flex items-center gap-4 2xl:gap-6">
            {(pageLinks ?? ['Services', 'Why Us', 'Areas', 'About', 'Contact'].map(item => [item, '#' + item.toLowerCase().replace(' ', '-')])).map(([item, href]) => (
              <li key={item}>
                <NavLink 
                  href={href}
                  className="text-gray-600 text-base font-medium tracking-wider uppercase hover:text-brand-blue-deep transition-colors relative group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-green-sage transition-all duration-300 group-hover:w-full"></span>
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-6">
            <a href="tel:07821541835" className="hidden md:flex items-center gap-2 text-brand-green-sage font-semibold text-base">
              <Phone className="w-4 h-4" />
              07821541835
            </a>
            <NavLink href={quoteUrl || '#contact'} className="hidden sm:inline-flex bg-brand-green-sage hover:bg-brand-green-sage/90 text-white px-6 py-2.5 rounded text-base font-bold uppercase tracking-widest transition-all hover:-translate-y-0.5 shadow-lg shadow-brand-green-sage/20">
              Free Quote
            </NavLink>
            <button 
              className="xl:hidden text-brand-blue-deep p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="xl:hidden fixed inset-0 w-full h-screen [height:100dvh] bg-white z-[100] flex flex-col overflow-y-auto"
          >
            <div className="flex items-center justify-between h-20 px-6 border-b border-gray-100 flex-shrink-0">
              <Link to="/" className="flex items-center gap-3" onClick={() => setMobileMenuOpen(false)}>
                <div className="w-10 h-10 overflow-hidden rounded-full border border-gray-200">
                  <img 
                    src={fallbackLogo}
                    alt="Safai Services Logo" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                </div>
                <div className="font-serif text-lg font-bold text-brand-blue-deep">Safai Services</div>
              </Link>
              <button 
                className="text-brand-blue-deep p-2"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation"
              >
                <X size={32} />
              </button>
            </div>

            <div className="flex-1 flex flex-col justify-between px-6 py-6 sm:py-8 overflow-y-auto">
              <ul className="flex flex-col items-center justify-center my-auto gap-5 sm:gap-6 w-full py-4">
                {(pageLinks ?? ['Services', 'Why Us', 'Areas', 'About', 'Contact'].map(item => [item, '#' + item.toLowerCase().replace(' ', '-')])).map(([item, href], index) => (
                  <motion.li 
                    key={item}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08 }}
                    className="w-full text-center"
                  >
                    <NavLink 
                      href={href}
                      className="text-brand-blue-deep text-2xl sm:text-3xl font-bold block py-1.5 hover:text-brand-green-sage transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item}
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
              
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="pt-6 border-t border-gray-100 flex flex-col items-center gap-4 w-full flex-shrink-0"
              >
                <a href="tel:07821541835" className="flex items-center gap-2.5 text-brand-green-sage font-bold text-xl">
                  <Phone className="w-5 h-5" />
                  07821541835
                </a>
                <div className="flex flex-col sm:flex-row gap-3 w-full max-w-xs">
                  <NavLink 
                    href={quoteUrl || '#contact'}
                    className="w-full text-center bg-brand-green-sage text-white py-3.5 rounded-xl font-bold uppercase tracking-widest text-sm shadow-lg hover:bg-brand-green-sage/90 transition-all block"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Free Quote
                  </NavLink>
                  <a 
                    href="https://wa.me/447821541835?text=Hello%20Safai%20Cleaning%20Services%20%F0%9F%91%8B%2C%0A%0AMy%20name%20is%20%5BYour%20Name%5D%2C%20and%20I%20have%20a%20specific%20service%20inquiry%20regarding%3A%20%5BSpecific%20Service%20Inquiry%20-%20e.g.%20Domestic%20Cleaning%2C%20Commercial%20Cleaning%2C%20Deep%20Clean%5D.%0A%0ACould%20you%20please%20provide%20more%20information%20on%20availability%20and%20a%20quote%3F%0A%0AThank%20you!" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-full text-center bg-[#25D366] hover:bg-[#1baf55] text-white py-3.5 rounded-xl font-bold uppercase tracking-widest text-sm shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    WhatsApp
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const HERO_IMAGES = [
  "https://lh3.googleusercontent.com/d/1JzkcmkYfrav758Zb7qcaKX0zFLM0dKXY",
  "https://lh3.googleusercontent.com/d/1CdNqTU9BsZbyh5GMN5SQ0c2n4ZMzXwPs",
  "https://lh3.googleusercontent.com/d/16aPJRjwh3sKCPv0jLkCNDqzB60N9qCu6",
  "https://lh3.googleusercontent.com/d/1LwyHyCtZcrmw2hJSDFU9P7cMjAeThNYT"
];

const HERO_CONTENT = [
  {
    subtitle: "UK Cleaning Company · London",
    title: (
      <>
        Cleaning Excellence,<br />
        Delivered Every<br />
        Single Time
      </>
    ),
    description: "Safai Services Ltd provides residential and commercial cleaning. Check availability for your property and postcode with our team."
  },
  {
    subtitle: "Commercial & Residential",
    title: (
      <>
        Spotless Spaces,<br />
        Healthier<br />
        Environments
      </>
    ),
    description: "From office buildings to private homes, our expert team works to the cleaning scope tailored to your specific needs and schedule."
  },
  {
    subtitle: "Trusted Professionals",
    title: (
      <>
        Reliable Service,<br />
        Careful<br />
        Satisfaction
      </>
    ),
    description: "Discuss your property, preferred products and any staff vetting or insurance requirements with our team before booking."
  },
  {
    subtitle: "Expert Cleaning Team",
    title: (
      <>
        Dedicated Staff,<br />
        Exceptional<br />
        Results
      </>
    ),
    description: "Discuss your cleaning priorities and preferred schedule with our team."
  }
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center bg-white overflow-hidden pt-20 pb-12 lg:pb-0">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute inset-0" style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 59px, black 59px, black 60px), repeating-linear-gradient(90deg, transparent, transparent 59px, black 59px, black 60px)' }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Content - Text */}
          <div className="flex flex-col items-start text-left pt-12 lg:pt-0 order-2 lg:order-1">
            <div className="min-h-[280px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div 
                  key={currentSlide}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.8 }}
                  className="flex flex-col items-start"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-brand-blue-mid font-semibold">{HERO_CONTENT[currentSlide].subtitle}</span>
                  </div>
                  <h1 className="text-gray-900 text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight tracking-tight">
                    {HERO_CONTENT[currentSlide].title}
                  </h1>
                  <p className="text-gray-600 text-lg md:text-xl mb-8 max-w-xl leading-relaxed">
                    {HERO_CONTENT[currentSlide].description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
            
            <div className="flex flex-wrap gap-4 mb-12">
              <a href={quoteUrl || '#contact'} className="bg-brand-blue-mid hover:bg-brand-blue-deep text-white px-8 py-4 rounded-lg font-semibold transition-all flex items-center gap-2 shadow-md group">
                <Mail className="w-5 h-5" />
                Get a Free Quote
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a href="tel:07821541835" className="border border-gray-300 hover:border-gray-400 text-gray-700 px-8 py-4 rounded-lg font-semibold transition-all flex items-center gap-2 bg-white hover:bg-gray-50">
                <Phone className="w-5 h-5" />
                Call Now
              </a>
            </div>

            <div className="flex flex-wrap gap-3 pt-8 border-t border-gray-100 w-full max-w-xl">
              {['Cleaning Plans', 'Flexible Scheduling', 'Agreed Cleaning Scope', 'Product Options', 'Request a Quote'].map((pill) => (
                <div key={pill} className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-full px-4 py-1.5 text-base font-semibold text-gray-600">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-green-sage"></div>
                  {pill}
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Image Slider */}
          <div className="relative h-[400px] sm:h-[500px] lg:h-[700px] w-full rounded-3xl overflow-hidden shadow-2xl order-1 lg:order-2">
            <AnimatePresence mode="popLayout">
              <motion.img 
                key={currentSlide}
                src={HERO_IMAGES[currentSlide]}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5 }}
                alt="Professional cleaning" 
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
                loading="eager"
              />
            </AnimatePresence>
            
            {/* Subtle gradient for depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent z-10 pointer-events-none"></div>
            
            {/* Floating Trust Badge */}
            <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 z-20 bg-white/95 backdrop-blur-sm p-4 rounded-2xl shadow-xl flex items-center gap-4">
              <div className="w-12 h-12 bg-brand-green-sage rounded-full flex items-center justify-center text-white">
                <Star className="w-6 h-6 fill-current" />
              </div>
              <div>
                <div className="text-brand-blue-deep font-bold text-base">Cleaning Support</div>
                <div className="text-gray-500 text-sm">Cleaning Service</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

const Ticker = () => {
  return (
    <div className="bg-brand-blue-mid py-4 overflow-hidden border-y border-white/5 relative z-20">
      <motion.div 
        animate={{ x: [0, -1500] }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="flex whitespace-nowrap gap-16 transform-gpu"
      >
        {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
          <div key={i} className="flex items-center gap-3 text-white/90 text-base font-bold tracking-[0.15em] uppercase">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-green-light"></div>
            {item}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

const About = () => {
  return (
    <section id="about" className="bg-white">
      {/* Top Banner */}
      <div className="bg-brand-blue-deep py-12 md:py-20 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-white text-2xl sm:text-4xl md:text-5xl font-bold mb-4 font-sans">About Safai Services Ltd</h1>
          <p className="text-blue-100 max-w-3xl mx-auto text-lg leading-relaxed">
            A UK-registered professional cleaning company delivering premium solutions<br className="hidden md:block" /> across London and surrounding regions.
          </p>
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-brand-blue-deep mb-6 font-sans">Trusted. Professional. Reliable.</h2>
            
            <p className="text-gray-600 mb-6 leading-relaxed text-[1.05rem]">
              Safai Services Ltd is a UK-registered professional cleaning company delivering premium residential and commercial cleaning services across London, Luton, Bedford, Milton Keynes, Towcester, Northampton, Coventry, Birmingham, Kettering, and the surrounding regions.
            </p>
            
            <p className="text-gray-600 mb-10 leading-relaxed text-[1.05rem]">
              We specialise in tailored cleaning solutions that promote healthier, safer, and more productive environments — for homes, offices, hotels, and construction sites alike.
            </p>

            <div className="grid sm:grid-cols-2 gap-y-5 gap-x-8 mb-10">
              {[
                'Agreed Cleaning Checklist',
                'Cleaning Requirements Discussed',
                'Product Choices Discussed',
                'Site Requirements Discussed',
                'Custom Cleaning Plans',
                'Customer Feedback Welcome'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0" />
                  <span className="text-gray-800 font-medium text-base">{item}</span>
                </div>
              ))}
            </div>

            <div className="inline-block bg-brand-blue-pale/30 px-6 py-4 rounded-xl border border-brand-blue-pale">
              <p className="text-brand-blue-mid text-sm font-bold tracking-widest uppercase mb-1">Registered company · Safai Services Ltd</p>
              <p className="text-2xl font-bold text-brand-blue-deep">16791702</p>
            </div>
          </motion.div>

          {/* Right Side: Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img 
              src="https://lh3.googleusercontent.com/d/105APTPaityZSkkyGADmtqzyuLoWxNf_Q" 
              alt="Professional cleaner in kitchen" 
              className="w-full h-auto rounded-3xl object-cover shadow-lg"
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
            />
          </motion.div>

        </div>

        {/* Mission and Vision Statements */}
        <div className="grid md:grid-cols-2 gap-8 mt-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-brand-off-white p-10 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
              <Target className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold text-brand-blue-deep mb-4 font-sans">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              To provide exceptional, reliable, and eco-friendly cleaning services that enhance the health, safety, and productivity of our clients' environments. We strive to build long-lasting relationships based on trust, transparency, and consistently exceeding expectations.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-brand-off-white p-10 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
              <Eye className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold text-brand-blue-deep mb-4 font-sans">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              To be the UK's most trusted and innovative cleaning service provider, setting the industry standard for excellence, sustainability, and customer satisfaction. We envision a future where every space we touch becomes a cleaner, safer, and more inspiring place to live and work.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  return (
    <section id="services" className="py-24 bg-brand-off-white">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block bg-brand-blue-pale text-brand-blue-bright text-base font-bold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-6">What We Offer</span>
          <h2 className="text-4xl font-bold mb-4">Our Professional Cleaning Services</h2>
          <div className="divider mx-auto"></div>
          <p className="text-brand-text-muted">Tell us your requirements and budget so we can confirm the available options. Contact us for a free, no-obligation quote.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((svc, i) => (
            <motion.div 
              key={svc.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: Math.min(i * 0.05, 0.3) }}
              className="bg-white rounded overflow-hidden shadow-lg border border-brand-blue-pale group hover:-translate-y-2 transition-all duration-300"
            >
              <div className="relative h-52 overflow-hidden">
                <div className="absolute top-4 left-4 z-20 w-8 h-8 bg-brand-blue-mid text-white rounded-full flex items-center justify-center text-sm font-bold">
                  {svc.id}
                </div>
                <div className="absolute inset-0 bg-linear-to-t from-brand-blue-deep/60 to-transparent z-10"></div>
                <img 
                  src={svc.image} 
                  alt={svc.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-brand-text-dark mb-3 flex items-center gap-2">
                  <motion.span 
                    initial={{ scale: 0, rotate: -180, opacity: 0 }}
                    whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 200, damping: 10, delay: (i * 0.1) + 0.3 }}
                    className="text-brand-blue-bright inline-block transition-all duration-300 group-hover:scale-125 group-hover:rotate-12 group-hover:text-brand-blue-deep"
                  >
                    {svc.icon}
                  </motion.span>
                  {svc.title}
                </h3>
                <p className="text-base text-brand-text-muted leading-relaxed mb-6">
                  {svc.description}
                </p>
                <div className="flex items-center justify-between mt-auto">
                  <Link to={`/services/${svc.slug}`} className="inline-flex items-center gap-2 text-sm font-bold text-brand-blue-bright uppercase tracking-widest hover:gap-3 transition-all">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a href={quoteUrl || '#contact'} className="inline-flex items-center gap-2 text-sm font-bold text-brand-green-sage uppercase tracking-widest hover:gap-3 transition-all">
                    Get Quote <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-base text-brand-text-muted mb-6">Service scope is agreed before booking. Contact us for a tailored quote.</p>
          <a href={quoteUrl || '#contact'} className="bg-brand-blue-mid hover:bg-brand-blue-bright text-white px-10 py-4 rounded font-bold uppercase tracking-widest text-base transition-all shadow-xl">
            Request Your Free Quote
          </a>
        </div>
      </div>
    </section>
  );
};

const AnimatedCounter = ({ value, suffix = '', prefix = '' }: { value: number, suffix?: string, prefix?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);

  useEffect(() => {
    if (isInView) {
      const animation = animate(count, value, { duration: 2, ease: "easeOut" });
      return animation.stop;
    }
  }, [count, value, isInView]);

  return (
    <span ref={ref} className="inline-flex items-center">
      {prefix}
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
};

const WhyUs = () => {
  return (
    <section id="why-us" className="py-24 bg-brand-blue-deep relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-blue-bright/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative flex flex-col gap-6"
          >
            <img 
              src="https://lh3.googleusercontent.com/d/1oqrH_J7XjUrjcAS70wnbBB0Mt4dqjQSO" 
              alt="Safai Services Logo" 
              className="w-full h-[380px] object-contain rounded"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
            
            <div className="grid grid-cols-2 gap-4">
              {[
                { n: 'Home', l: 'Cleaning' },
                { n: 'Office', l: 'Cleaning' },
                { n: 'One-off', l: 'Enquiries' },
                { n: 'Regular', l: 'Enquiries' }
              ].map((stat, i) => (
                <div key={i} className="bg-white/5 border border-white/10 p-4 rounded text-center">
                  <div className="font-serif text-2xl font-bold text-white">{stat.n}</div>
                  <div className="text-base tracking-widest uppercase text-white/60 mt-1">{stat.l}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-brand-green-sage/20 text-brand-green-light text-base font-bold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-6">Why Choose Us</span>
            <h2 className="text-white text-4xl md:text-5xl font-bold mb-4 leading-tight">The Safai Standard<br /><span className="italic text-brand-blue-light">of Excellence</span></h2>
            <div className="divider"></div>
            
            <div className="space-y-8 mt-10">
              {[
                { title: 'Staff & Site Requirements', desc: 'Tell us about any vetting, access or site induction requirements before booking so we can confirm what can be provided.', icon: <ShieldCheck className="w-6 h-6 text-brand-blue-light" /> },
                { title: 'Quality Assurance System', desc: 'Post-service checks and client feedback loops ensure consistent, high-quality results on every visit.', icon: <CheckCircle2 className="w-6 h-6 text-brand-blue-light" /> },
                { title: 'Product Choices Discussed', desc: 'Tell us about allergies, pets, surface types and preferred products so suitable options can be discussed.', icon: <Leaf className="w-6 h-6 text-brand-blue-light" /> },
                { title: 'Site Safety Requirements', desc: 'Please share site rules, access restrictions and product handling requirements when requesting a quote.', icon: <ShieldCheck className="w-6 h-6 text-brand-blue-light" /> },
                { title: 'Flexible Scheduling', desc: 'Evenings, weekends, one-off cleans or regular contracts. We accommodate urgent bookings wherever possible.', icon: <Clock className="w-6 h-6 text-brand-blue-light" /> }
              ].map((item, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-6 pb-6 border-b border-white/10 last:border-0"
                >
                  <div className="w-12 h-12 shrink-0 bg-brand-blue-bright/20 border border-brand-blue-light/30 rounded-lg flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg mb-1">{item.title}</h4>
                    <p className="text-white/50 text-base leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block bg-brand-blue-pale text-brand-blue-bright text-base font-bold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-6">How It Works</span>
          <h2 className="text-4xl font-bold mb-4">Our Simple 4-Step Process</h2>
          <div className="divider mx-auto"></div>
          <p className="text-brand-text-muted">Getting started with Safai Services is simple, transparent, and stress-free from first contact to clean completion.</p>
        </motion.div>

        <div className="relative">
          {/* Connector Line */}
          <div className="absolute top-10 left-[15%] right-[15%] h-[2px] bg-linear-to-r from-brand-blue-mid to-brand-green-sage hidden lg:block"></div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { n: '1', t: 'Request a Quote', d: 'Contact us via phone, email, or WhatsApp. We\'ll provide a free, no-obligation quote promptly.' },
              { n: '2', t: 'Book Your Service', d: 'Choose your preferred date and time. We accommodate evenings, weekends, and urgent bookings.' },
              { n: '3', t: 'We Deliver Excellence', d: 'Our team carries out the tasks agreed in your booking.' },
              { n: '4', t: 'Quality Check', d: 'We conduct a post-service review and welcome your feedback to ensure complete satisfaction.' }
            ].map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center relative z-10"
              >
                <div className="w-20 h-20 rounded-full bg-white border-2 border-brand-blue-mid flex items-center justify-center font-serif text-2xl font-bold text-brand-blue-mid mx-auto mb-6 shadow-xl">
                  {step.n}
                </div>
                <h4 className="font-bold text-brand-text-dark mb-3">{step.t}</h4>
                <p className="text-base text-brand-text-muted leading-relaxed">{step.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Areas = () => {
  return (
    <section id="areas" className="py-24 bg-brand-off-white">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block bg-brand-blue-pale text-brand-blue-bright text-base font-bold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-6">Where We Operate</span>
          <h2 className="text-4xl font-bold mb-4">Our Service Areas</h2>
          <div className="divider mx-auto"></div>
          <p className="text-brand-text-muted">Enquire about cleaning in the areas below. Availability depends on your postcode, service and preferred date.</p>
        </motion.div>

        <div className="grid grid-cols-1 min-[370px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {AREAS.map((area, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: Math.min(i * 0.05, 0.3) }}
              className="bg-white border border-brand-blue-pale p-3 sm:p-5 rounded flex items-center gap-2 sm:gap-4 hover:border-brand-blue-mid hover:bg-brand-blue-pale transition-all group"
            >
              <div className="w-7 h-7 sm:w-10 sm:h-10 shrink-0 bg-brand-blue-pale rounded-full flex items-center justify-center group-hover:bg-brand-blue-mid transition-colors">
                <MapPin className="w-5 h-5 text-brand-blue-mid group-hover:text-white" />
              </div>
              <div>
              <div className="text-sm sm:text-base font-bold text-brand-text-dark">{area.name}</div>
              <div className="text-xs sm:text-base text-brand-text-muted uppercase tracking-wider [overflow-wrap:anywhere]">{area.sub}</div>
              </div>
            </motion.div>
          ))}
          <motion.a 
            href={quoteUrl || '#contact'}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: AREAS.length * 0.05 }}
            className="bg-brand-blue-pale border border-brand-blue-mid border-dashed p-3 sm:p-5 rounded flex items-center gap-2 sm:gap-4 hover:bg-brand-blue-mid/10 transition-colors"
          >
            <div className="w-7 h-7 sm:w-10 sm:h-10 shrink-0 bg-brand-blue-mid rounded-full flex items-center justify-center">
              <Plus className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-base font-bold text-brand-blue-mid">Your Area?</div>
              <div className="text-base text-brand-text-muted uppercase tracking-wider">Ask us today</div>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
};

const Reviews = () => {
  return (
    <section id="reviews" className="py-24 bg-gray-50/50 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-blue-pale/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-green-sage/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="inline-block bg-brand-blue-pale text-brand-blue-bright text-sm font-bold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-6">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-bold text-brand-blue-deep mb-6 leading-tight">Trusted by Homes & Businesses Across London</h2>
          <p className="text-lg text-brand-text-muted leading-relaxed">
            We take pride in our work and the long-lasting relationships we build with our clients. 
            Here is what they have to say about Safai Services.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {REVIEWS.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: Math.min(i * 0.05, 0.3), duration: 0.5 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-brand-blue-pale hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-[#F5A623] text-[#F5A623]" />
                ))}
              </div>
              
              <div className="relative mb-8 flex-grow">
                <Quote className="absolute -top-2 -left-2 w-10 h-10 text-brand-blue-pale/30 rotate-180 -z-10" />
                <p className="text-brand-text-body text-base leading-relaxed relative z-10 italic">
                  "{review.text}"
                </p>
              </div>

              <div className="flex items-center gap-4 mt-auto pt-6 border-t border-gray-50">
                <div className="w-12 h-12 rounded-full bg-brand-blue-mid flex items-center justify-center text-white font-bold text-lg shadow-inner uppercase">
                  {review.initials}
                </div>
                <div>
                  <div className="text-base font-bold text-brand-text-dark leading-none mb-1">{review.name}</div>
                  <div className="text-sm text-brand-text-muted font-medium">{review.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust & Google Rating Bar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-brand-blue-deep rounded-3xl p-8 md:p-12 text-white overflow-hidden relative"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          
          <div className="grid md:grid-cols-4 gap-8 items-center relative z-10">
            <div className="md:col-span-1 border-b md:border-b-0 md:border-r border-white/10 pb-8 md:pb-0 md:pr-8 text-center md:text-left">
              <div className="flex flex-col items-center md:items-start">
                <div className="text-4xl font-bold mb-2">4.9/5</div>
                <div className="flex gap-1 mb-2">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <div className="text-sm text-white/60 font-medium uppercase tracking-widest">Average Google Rating</div>
              </div>
            </div>
            
            <div className="md:col-span-3">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center opacity-60">
                {/* Standard Industry Trust Icons Placeholder concept */}
                <div className="flex flex-col items-center gap-2">
                  <ShieldCheck className="w-8 h-8" />
                  <span className="text-sm font-bold uppercase tracking-tighter">Fully Insured</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Award className="w-8 h-8" />
                  <span className="text-sm font-bold uppercase tracking-tighter">DBS Checked</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Handshake className="w-8 h-8" />
                  <span className="text-sm font-bold uppercase tracking-tighter">Guaranteed</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Clock className="w-8 h-8" />
                  <span className="text-sm font-bold uppercase tracking-tighter">Reliable</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const BookingCalendar = ({ 
  selectedDate, 
  onSelectDate, 
  selectedTime, 
  onSelectTime 
}: { 
  selectedDate: Date | null, 
  onSelectDate: (date: Date) => void, 
  selectedTime: string, 
  onSelectTime: (time: string) => void 
}) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();

  const prevMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  const nextMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));

  const days = [];
  for (let i = 0; i < firstDayOfMonth; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), i));
  }

  const timeSlots = ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00'];

  const isSameDay = (d1: Date | null, d2: Date | null) => {
    if (!d1 || !d2) return false;
    return d1.getDate() === d2.getDate() && d1.getMonth() === d2.getMonth() && d1.getFullYear() === d2.getFullYear();
  };

  const isPastDay = (date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

  return (
    <div className="space-y-6">
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-bold text-brand-blue-deep">
            {currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
          </h4>
          <div className="flex gap-2">
            <button type="button" aria-label="Previous month" onClick={prevMonth} className="p-2 rounded-lg hover:bg-gray-200 transition-colors text-brand-text-dark">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button type="button" aria-label="Next month" onClick={nextMonth} className="p-2 rounded-lg hover:bg-gray-200 transition-colors text-brand-text-dark">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-7 gap-1 text-center mb-2">
          {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
            <div key={day} className="text-[10px] sm:text-xs font-bold text-brand-text-muted py-2">{day}</div>
          ))}
        </div>
        
        <div className="grid grid-cols-7 gap-1">
          {days.map((date, i) => {
            if (!date) return <div key={`empty-${i}`} className="p-2" />;
            
            const isSelected = isSameDay(date, selectedDate);
            const isPast = isPastDay(date);
            
            return (
              <button
                key={i}
                type="button"
                disabled={isPast}
                aria-label={date.toLocaleDateString('en-GB', {dateStyle: 'full'})}
                aria-pressed={isSelected}
                onClick={() => onSelectDate(date)}
                className={`
                  p-1 sm:p-2 rounded-lg text-sm sm:text-base font-medium transition-all
                  ${isSelected ? 'bg-brand-blue-mid text-white shadow-md' : ''}
                  ${!isSelected && !isPast ? 'hover:bg-brand-blue-pale/50 text-brand-text-dark' : ''}
                  ${isPast ? 'text-gray-300 cursor-not-allowed' : ''}
                `}
              >
                {date.getDate()}
              </button>
            );
          })}
        </div>
      </div>

      {selectedDate && (
        <div className="animate-in fade-in slide-in-from-top-2 duration-300">
          <h4 className="text-base font-bold text-brand-blue-deep mb-3 flex items-center gap-2">
            <Clock className="w-4 h-4 text-brand-blue-mid" /> Preferred Times
          </h4>
          <div className="grid grid-cols-3 gap-3">
            {timeSlots.map(time => (
              <button
                key={time}
                type="button"
                onClick={() => onSelectTime(time)}
                aria-pressed={selectedTime === time}
                className={`
                  py-3 rounded-xl border-2 text-base font-bold transition-all
                  ${selectedTime === time 
                    ? 'border-brand-blue-mid bg-brand-blue-pale/30 text-brand-blue-deep' 
                    : 'border-gray-100 bg-white text-brand-text-muted hover:border-brand-blue-pale hover:text-brand-blue-deep'}
                `}
              >
                {time}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const ContactForm = () => {
  const [formData, setFormData] = useState<{
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    service: string;
    message: string;
    date: Date | null;
    time: string;
  }>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    service: '',
    message: '',
    date: null,
    time: ''
  });
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [formError, setFormError] = useState('');
  const [submittedWhatsApp, setSubmittedWhatsApp] = useState('');

  const customerName = (formData.firstName || formData.lastName) 
    ? `${formData.firstName} ${formData.lastName}`.trim() 
    : '[Your Name]';
  const serviceInquiry = formData.service || '[Specific Service Inquiry - e.g. Domestic Cleaning, Commercial Cleaning, Deep Clean]';

  const whatsappText = `Hello Safai Cleaning Services 👋,\n\nMy name is ${customerName}, and I have a specific service inquiry regarding: ${serviceInquiry}.\n\nCould you please provide more information on availability and a quote?\n\nThank you!`;
  const whatsappUrl = `https://wa.me/447821541835?text=${encodeURIComponent(whatsappText)}`;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError('');
    setFormStatus('sending');

    const date = formData.date;
    const bookingDate = date
      ? [date.getFullYear(), date.getMonth() + 1, date.getDate()]
          .map(value => String(value).padStart(2, '0')).join('-')
      : '';
    const website = String(new FormData(e.currentTarget).get('website') || '');
    const payload = wordpress ? {
      first_name: formData.firstName,
      last_name: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      service: formData.service,
      message: formData.message,
      date: bookingDate,
      time: formData.time,
      website,
    } : {
      name: `${formData.firstName} ${formData.lastName}`,
      email: formData.email,
      phone: formData.phone,
      service: formData.service || 'General Enquiry',
      message: formData.message,
      bookingDate: bookingDate || 'Not specified',
      bookingTime: formData.time || 'Not specified',
      _subject: 'New Safai website enquiry',
      _template: 'table',
      _captcha: 'false',
    };

    try {
      const response = await fetch(wordpress?.enquiryUrl || 'https://formsubmit.co/ajax/info@safaicleaningservices.co.uk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok || result.success === false || result.success === 'false') {
        throw new Error(result.message || 'Please try again or call us on 07821 541835.');
      }
      setSubmittedWhatsApp(whatsappUrl);
      setFormStatus('sent');
      setFormData({ firstName: '', lastName: '', email: '', phone: '', service: '', message: '', date: null, time: '' });
    } catch (error) {
      setFormStatus('idle');
      setFormError(error instanceof Error && error.message !== 'Failed to fetch'
        ? error.message
        : 'Your enquiry could not be sent. Please try again or call us on 07821 541835.');
    }
  };

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-8 md:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden">
      <div className="mb-8">
        <h3 className="text-2xl font-bold text-brand-blue-deep mb-2">Send us a Message</h3>
        <p className="text-base font-medium text-brand-text-muted">
          Fill out the form below and our team will get back to you shortly.
        </p>
      </div>

      {formStatus === 'sent' ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-12"
        >
          <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h4 className="text-2xl font-bold text-brand-blue-deep mb-3">Message Sent!</h4>
          <p className="text-brand-text-muted mb-6 max-w-md mx-auto leading-relaxed">
            Thank you for reaching out. Your enquiry has been sent directly to <strong className="text-brand-blue-deep">info@safaicleaningservices.co.uk</strong>. Our team will get back to you shortly.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">
            <button 
              type="button" 
              onClick={() => setFormStatus('idle')}
              className="bg-brand-blue-mid hover:bg-brand-blue-deep text-white px-8 py-4 rounded-xl font-bold uppercase tracking-widest text-sm transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Send Another Message
            </button>
            <a 
              href={submittedWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#1baf55] text-white px-6 py-4 rounded-xl font-bold uppercase tracking-widest text-sm transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              <MessageSquare className="w-4 h-4" />
              WhatsApp Us
            </a>
            <a 
              href="mailto:info@safaicleaningservices.co.uk?subject=Website%20Enquiry%20-%20Safai%20Services"
              className="bg-gray-100 hover:bg-gray-200 text-brand-blue-deep px-6 py-4 rounded-xl font-bold uppercase tracking-widest text-sm transition-all flex items-center justify-center gap-2"
            >
              <Mail className="w-4 h-4" />
              Email Direct Copy
            </a>
          </div>
        </motion.div>
      ) : (
        <form 
          onSubmit={handleSubmit} 
          action={wordpress?.enquiryUrl || "https://formsubmit.co/info@safaicleaningservices.co.uk"}
          method="POST" 
          className="space-y-5"
        >
          <label className="sr-only" aria-hidden="true">Leave this blank <input name="website" tabIndex={-1} autoComplete="off" /></label>
          {formError && <p role="alert" className="text-red-700">{formError}</p>}
          <input type="hidden" name="_subject" value={`New Enquiry from ${formData.firstName} ${formData.lastName} - Safai Services`} />
          <input type="hidden" name="_template" value="table" />
          <input type="hidden" name="_captcha" value="false" />
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label htmlFor="safai-first-name" className="text-sm font-bold tracking-wider uppercase text-brand-text-muted">First Name *</label>
              <input id="safai-first-name" type="text" required value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} placeholder="John" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-blue-pale focus:border-brand-blue-mid transition-all" />
            </div>
            <div className="space-y-2">
              <label htmlFor="safai-last-name" className="text-sm font-bold tracking-wider uppercase text-brand-text-muted">Last Name *</label>
              <input id="safai-last-name" type="text" required value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} placeholder="Smith" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-blue-pale focus:border-brand-blue-mid transition-all" />
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label htmlFor="safai-email" className="text-sm font-bold tracking-wider uppercase text-brand-text-muted">Email Address *</label>
              <input id="safai-email" type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} placeholder="john@example.com" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-blue-pale focus:border-brand-blue-mid transition-all" />
            </div>
            <div className="space-y-2">
              <label htmlFor="safai-phone" className="text-sm font-bold tracking-wider uppercase text-brand-text-muted">Phone Number *</label>
              <input id="safai-phone" type="tel" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} placeholder="+44 7000 000000" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-blue-pale focus:border-brand-blue-mid transition-all" />
            </div>
          </div>
          <div className="space-y-2">
            <label htmlFor="safai-service" className="text-sm font-bold tracking-wider uppercase text-brand-text-muted">Service of Interest</label>
            <select id="safai-service"
              value={formData.service} 
              onChange={e => setFormData({...formData, service: e.target.value})}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-blue-pale focus:border-brand-blue-mid transition-all text-brand-text-dark"
            >
              <option value="">Select a service...</option>
              {SERVICES.map(s => (
                <option key={s.id} value={s.title}>{s.title}</option>
              ))}
              <option value="Other">Other</option>
            </select>
          </div>
          <div className="space-y-2">
            <label htmlFor="safai-message" className="text-sm font-bold tracking-wider uppercase text-brand-text-muted">Message *</label>
            <textarea id="safai-message" required value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} placeholder="How can we help you?" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-blue-pale focus:border-brand-blue-mid transition-all min-h-[120px] resize-y"></textarea>
          </div>

          <div className="space-y-2 pt-2">
            <label className="text-sm font-bold tracking-wider uppercase text-brand-text-muted flex items-center gap-2">
              <Calendar className="w-4 h-4 text-brand-blue-mid" /> Preferred Booking Date & Time (Optional)
            </label>
            <p className="text-sm text-brand-text-muted">Your preferred date and time are a request. Our team will confirm availability.</p>
            <BookingCalendar 
              selectedDate={formData.date}
              onSelectDate={(date) => setFormData({...formData, date, time: ''})}
              selectedTime={formData.time}
              onSelectTime={(time) => setFormData({...formData, time})}
            />
          </div>

          <button 
            type="submit" 
            disabled={formStatus !== 'idle'}
            className="w-full bg-brand-blue-mid hover:bg-brand-blue-deep disabled:opacity-50 disabled:cursor-not-allowed text-white py-4 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 mt-4"
          >
            {formStatus === 'idle' ? 'Send Message & Request Booking' : 'Sending...'} 
          </button>

          <div className="pt-2">
            <a 
              href={whatsappUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full py-4 bg-[#25D366] hover:bg-[#1baf55] text-white rounded-xl font-bold uppercase tracking-widest text-sm sm:text-base transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
            >
              <MessageSquare className="w-5 h-5" />
              Prefer WhatsApp? Message Us Instantly
            </a>
            <p className="text-xs text-center text-brand-text-muted mt-2">
              Opens WhatsApp with a personalized message template including your name and service inquiry.
            </p>
          </div>
        </form>
      )}
    </div>
  );
};

const Contact = ({ standalone = false }: {standalone?: boolean}) => {
  const Heading = standalone ? 'h1' : 'h2';
  const [mapEnabled, setMapEnabled] = useState(false);
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block bg-brand-blue-pale text-brand-blue-bright text-base font-bold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-6">Get In Touch</span>
          <Heading className="text-4xl font-bold mb-4">Contact Safai Services</Heading>
          <div className="divider mx-auto"></div>
          <p className="text-brand-text-muted">Reach out for a free, no-obligation quote. We respond promptly to all enquiries via phone, WhatsApp, or email.</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 xl:gap-16 items-start">
          <div className="space-y-10">
            {[
              { label: 'Phone', value: '07821541835', href: 'tel:07821541835', icon: <Phone className="w-5 h-5 text-brand-blue-mid" /> },
              { label: 'WhatsApp Enquiry', value: 'Message us on WhatsApp', href: 'https://wa.me/447821541835?text=Hello%20Safai%20Cleaning%20Services%20%F0%9F%91%8B%2C%0A%0AMy%20name%20is%20%5BYour%20Name%5D%2C%20and%20I%20have%20a%20specific%20service%20inquiry%20regarding%3A%20%5BSpecific%20Service%20Inquiry%20-%20e.g.%20Domestic%20Cleaning%2C%20Commercial%20Cleaning%2C%20Deep%20Clean%5D.%0A%0ACould%20you%20please%20provide%20more%20information%20on%20availability%20and%20a%20quote%3F%0A%0AThank%20you!', icon: <MessageSquare className="w-5 h-5 text-[#25D366]" /> },
              { label: 'Email', value: 'info@safaicleaningservices.co.uk', href: 'mailto:info@safaicleaningservices.co.uk', icon: <Mail className="w-5 h-5 text-brand-blue-mid" /> },
              { label: 'Registered Address', value: '128 City Road, London, EC1V 2NX, United Kingdom', href: 'https://maps.google.com/?q=128+City+Road+London+EC1V+2NX', icon: <MapPin className="w-5 h-5 text-brand-blue-mid" /> },
              { label: 'Website', value: 'safaicleaningservices.co.uk', href: 'https://safaicleaningservices.co.uk', icon: <Globe className="w-5 h-5 text-brand-blue-mid" /> }
            ].map((item, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-6"
              >
                <div className="w-12 h-12 shrink-0 bg-brand-blue-pale rounded-lg flex items-center justify-center">
                  {item.icon}
                </div>
                <div>
                  <h5 className="text-base font-bold tracking-widest uppercase text-brand-text-muted mb-1">{item.label}</h5>
                  {item.href ? (
                    <a 
                      href={item.href} 
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="text-lg font-bold text-brand-text-dark hover:text-brand-blue-bright transition-colors"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-lg font-bold text-brand-text-dark">{item.value}</p>
                  )}
                </div>
              </motion.div>
            ))}

            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-md">
              <div className="p-4 bg-brand-off-white border-b border-gray-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm font-bold text-brand-blue-deep">
                  <MapPin className="w-4 h-4 text-brand-blue-mid" />
                  <span>128 City Road, London, EC1V 2NX</span>
                </div>
                <a 
                  href="https://maps.google.com/?q=128+City+Road+London+EC1V+2NX" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-brand-blue-mid hover:bg-brand-blue-deep text-white px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all inline-flex items-center gap-1.5 shadow-sm"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  Open in Google Maps
                </a>
              </div>
              <div className="w-full h-72 sm:h-80 relative bg-gray-100">
                {mapEnabled ? <iframe
                  title="Safai Cleaning Services Office Location - 128 City Road, London"
                  src="https://maps.google.com/maps?q=128+City+Road,+London+EC1V+2NX,+United+Kingdom&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 w-full h-full"
                ></iframe> : <div className="h-full flex flex-col items-center justify-center gap-4 px-6 text-center">
                  <p>Loading this map connects to Google Maps, which may use cookies and process device data.</p>
                  <button type="button" className="px-5 py-3 bg-brand-blue-mid text-white rounded" onClick={() => setMapEnabled(true)}>Load Google Map</button>
                </div>}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};

const FAQ_ITEMS = [
  {
    question: "Are your cleaners fully vetted and insured?",
    answer: "Ask us for details of the insurance cover and staff checks relevant to your booking. We will confirm the available documentation before you agree the service."
  },
  {
    question: "Do I need to provide cleaning supplies and equipment?",
    answer: "We will confirm which products and equipment are included in your quote. Tell us about allergies, pets, surface care instructions or preferred products before booking."
  },
  {
    question: "How do I book a cleaning service?",
    answer: "Booking is simple! You can fill out the contact form on our website, call us directly, or send us an email. We'll discuss your specific requirements, provide a free quote, and schedule a time that works best for you."
  },
  {
    question: "What happens if I'm not satisfied with the clean?",
    answer: "Please contact us promptly with details of the issue. We will review it against the agreed cleaning scope and discuss the next steps with you."
  },
  {
    question: "Do you offer both one-off and regular cleaning contracts?",
    answer: "We accept enquiries for one-off and regular cleaning. Contact us with your postcode, service and preferred frequency so we can confirm availability."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-brand-blue-pale/30">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-brand-blue-pale text-brand-blue-bright text-base font-bold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-6">FAQ</span>
          <h2 className="text-4xl font-bold mb-4 text-brand-blue-deep">Frequently Asked Questions</h2>
          <div className="divider mx-auto"></div>
        </motion.div>

        <div className="space-y-4">
          {FAQ_ITEMS.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white border border-gray-100 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 text-left flex items-center justify-between focus:outline-none"
              >
                <span className="font-bold text-brand-blue-deep pr-8">{item.question}</span>
                <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${openIndex === index ? 'bg-brand-blue-bright text-white' : 'bg-brand-blue-pale text-brand-blue-bright'}`}>
                  {openIndex === index ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </div>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-50 pt-4">
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#060d1a] pt-20">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 overflow-hidden rounded-full flex items-center justify-center border border-white/10">
                <img 
                  src="https://lh3.googleusercontent.com/d/1oqrH_J7XjUrjcAS70wnbBB0Mt4dqjQSO" 
                  alt="Safai Services Logo" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
              <div className="font-serif text-xl font-bold text-white">Safai Services</div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              Professional cleaning and facilities support services across London and the UK. Trusted, professional, reliable — every single time.
            </p>
            <div className="text-sm text-white/20 leading-loose">
              Company No: 16791702 | Registered in England & Wales<br />
              <a 
                href="https://maps.google.com/?q=128+City+Road+London+EC1V+2NX" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-white/60 transition-colors inline-flex items-center gap-1.5 mt-1"
              >
                <MapPin className="w-3.5 h-3.5 text-brand-green-sage" />
                128 City Road, London, EC1V 2NX
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h5 className="text-brand-green-light text-base font-bold tracking-[0.2em] uppercase mb-8">Services</h5>
            <ul className="space-y-4">
              {SERVICES.slice(0, 7).map(s => (
                <li key={s.id}><Link to={`/services/${s.slug}`} className="text-white/40 hover:text-white/80 transition-colors text-base">{s.title}</Link></li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h5 className="text-brand-green-light text-base font-bold tracking-[0.2em] uppercase mb-8">Service Areas</h5>
            <ul className="space-y-4">
              {AREAS.slice(0, 7).map(a => (
                <li key={a.name}><a href={coverageUrl || '/#areas'} className="text-white/40 hover:text-white/80 transition-colors text-base">{a.name}</a></li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h5 className="text-brand-green-light text-base font-bold tracking-[0.2em] uppercase mb-8">Contact</h5>
            <ul className="space-y-4 mb-8">
              <li><a href="tel:07821541835" className="text-white/40 hover:text-white/80 transition-colors text-base flex items-center gap-3"><Phone className="w-4 h-4" /> 07821541835</a></li>
              <li><a href="mailto:info@safaicleaningservices.co.uk" className="text-white/40 hover:text-white/80 transition-colors text-base flex items-center gap-3"><Mail className="w-4 h-4" /> info@safaicleaningservices.co.uk</a></li>
              <li><a href="https://maps.google.com/?q=128+City+Road+London+EC1V+2NX" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white/80 transition-colors text-base flex items-center gap-3"><MapPin className="w-4 h-4" /> 128 City Road, London, EC1V 2NX</a></li>
              <li><a href={quoteUrl || '/#contact'} className="text-white/40 hover:text-white/80 transition-colors text-base flex items-center gap-3"><Calendar className="w-4 h-4" /> Get a Free Quote</a></li>
              <li><a href="https://wa.me/447821541835?text=Hello%20Safai%20Cleaning%20Services%20%F0%9F%91%8B%2C%0A%0AMy%20name%20is%20%5BYour%20Name%5D%2C%20and%20I%20have%20a%20specific%20service%20inquiry%20regarding%3A%20%5BSpecific%20Service%20Inquiry%20-%20e.g.%20Domestic%20Cleaning%2C%20Commercial%20Cleaning%2C%20Deep%20Clean%5D.%0A%0ACould%20you%20please%20provide%20more%20information%20on%20availability%20and%20a%20quote%3F%0A%0AThank%20you!" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white/80 transition-colors text-base flex items-center gap-3"><MessageSquare className="w-4 h-4" /> WhatsApp Us</a></li>
            </ul>

          </motion.div>
        </div>

        {wordpress?.sitePages && (
          <nav aria-label="Site pages" className="flex flex-wrap gap-x-6 gap-y-3 pb-6">
            {Object.values(wordpress.sitePages).map(({title, url}) => (
              <a key={url} href={url} className="text-sm text-white/70 hover:text-white">{title}</a>
            ))}
          </nav>
        )}

        <div className="border-t border-white/5 py-8 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          <div className="flex flex-col items-center md:items-start gap-2">
            <p className="text-white/20 text-sm">© {new Date().getFullYear()} Safai Services Ltd. All rights reserved.</p>
            <p className="text-white/20 text-xs">Website design by <span className="font-semibold text-white/30 hover:text-white/60 transition-colors cursor-pointer">Drams Solution</span></p>
          </div>
          <div className="flex gap-8">
            <Link to="/privacy-policy" className="text-white/20 hover:text-white/60 transition-colors text-sm">Privacy Policy</Link>
            <Link to="/terms-of-service" className="text-white/20 hover:text-white/60 transition-colors text-sm">Terms of Service</Link>
            <Link to="/cookie-policy" className="text-white/20 hover:text-white/60 transition-colors text-sm">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES.find(s => s.slug === slug);

  if (!service) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-brand-off-white text-center px-6">
        <h1 className="text-4xl font-bold text-brand-blue-deep mb-4">Service Not Found</h1>
        <p className="text-brand-text-muted mb-8">The cleaning service you are looking for does not exist.</p>
        <Link to="/" className="bg-brand-blue-bright text-white px-8 py-3 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-brand-blue-mid transition-colors">
          Return Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <div className="relative h-[40vh] min-h-[400px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-white/85 z-10"></div>
          <img 
            src={service.image} 
            alt={service.title} 
            className="absolute inset-0 w-full h-full object-cover"
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="async"
          />
          <div className="relative z-20 text-center px-6 max-w-4xl mx-auto mt-16">
            <a href={servicesUrl || '/#services'} className="inline-flex items-center gap-2 text-brand-blue-deep hover:text-brand-green-sage mb-6 text-sm sm:text-base font-bold uppercase tracking-widest transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Services
            </a>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-brand-blue-deep mb-6 font-serif">{service.title}</h1>
            <p className="text-xl text-gray-600 font-light max-w-2xl mx-auto">{service.description}</p>
          </div>
        </div>

        {/* Content Section */}
        <div className="container mx-auto px-6 py-24">
          <div className="grid lg:grid-cols-12 gap-16">
            
            {/* Main Content */}
            <div className="lg:col-span-8">
              <div className="prose prose-lg max-w-none">
                <h2 className="text-3xl font-bold text-brand-blue-deep mb-6 font-serif">About This Service</h2>
                <p className="text-gray-600 leading-relaxed mb-12 text-lg">
                  {service.longDescription}
                </p>

                <h3 className="text-2xl font-bold text-brand-blue-deep mb-8 font-serif flex items-center gap-3">
                  <div className="w-10 h-10 bg-brand-blue-pale text-brand-blue-bright rounded-lg flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  What's Included
                </h3>
                
                <div className="bg-brand-off-white rounded-3xl p-8 md:p-10 border border-gray-100">
                  <ul className="grid sm:grid-cols-2 gap-y-6 gap-x-8">
                    {service.tasks.map((task, index) => (
                      <li key={index} className="flex items-start gap-4">
                        <div className="mt-1 w-6 h-6 rounded-full bg-brand-green-pale text-brand-green-sage flex items-center justify-center shrink-0">
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                        <span className="text-gray-700 leading-relaxed">{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4">
              <div className="sticky top-32 bg-brand-blue-deep rounded-3xl p-8 text-white shadow-2xl">
                <h3 className="text-2xl font-bold mb-4 font-serif">Ready to book?</h3>
                <p className="text-blue-100 mb-8 text-base leading-relaxed">
                  Get a free, no-obligation quote for our {service.title} service today. Our team is ready to help.
                </p>
                <div className="space-y-4">
                  <a href={quoteUrl || '/#contact'} className="block w-full bg-brand-green-sage hover:bg-brand-green-light text-white text-center py-4 rounded-xl font-bold uppercase tracking-widest text-base transition-colors">
                    Request a Quote
                  </a>
                  <a href={`https://wa.me/447821541835?text=${encodeURIComponent(`Hi Safai Services, I am interested in your ${service.title} service and would like to get a quote.`)}`} target="_blank" rel="noopener noreferrer" className="block w-full border border-white/20 hover:border-white text-center py-4 rounded-xl font-bold uppercase tracking-widest text-base transition-colors flex items-center justify-center gap-2">
                    <MessageSquare className="w-4 h-4" /> WhatsApp Us
                  </a>
                </div>
                
                <div className="mt-8 pt-8 border-t border-white/10">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5 text-brand-green-light" />
                    </div>
                    <div>
                      <div className="font-bold text-base">Scope agreed with you</div>
                      <div className="text-sm text-blue-200">Discuss your requirements</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                      <Star className="w-5 h-5 text-yellow-400" />
                    </div>
                    <div>
                      <div className="font-bold text-base">Cleaning Support</div>
                      <div className="text-sm text-blue-200">Request a tailored quote</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

const HomeOverview = () => {
  const featuredSlugs = ['home-deep-cleaning', 'office-workplace-cleaning', 'end-of-tenancy-cleaning'];
  const featuredServices = SERVICES.filter(service => featuredSlugs.includes(service.slug));
  const reasons = [
    { icon: CheckCircle2, title: 'A clear scope', copy: 'Agree which rooms, surfaces and tasks are included before booking.' },
    { icon: Calendar, title: 'A time that suits the property', copy: 'Tell us your preferred date, access arrangements and how often you need cleaning.' },
    { icon: MessageSquare, title: 'A direct point of contact', copy: 'Use the quote form, phone or WhatsApp to discuss requirements or ask about an existing booking.' },
  ];

  return (
    <>
      {featuredServices.length > 0 && (
        <section aria-labelledby="home-services" className="bg-brand-off-white py-14 md:py-20">
          <div className="container mx-auto px-6">
            <div className="max-w-2xl mb-8">
              <h2 id="home-services" className="text-3xl md:text-4xl mb-3">Cleaning services</h2>
              <p className="text-brand-text-muted">Find the right clean for your home, workplace or next move.</p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {featuredServices.map(service => (
                <article key={service.slug} className="min-w-0 flex flex-col overflow-hidden rounded-xl border border-brand-blue-pale bg-white">
                  <img src={service.image} alt="" className="aspect-video w-full object-cover" loading="lazy" decoding="async" />
                  <div className="flex flex-1 flex-col items-start p-5 md:p-6">
                    <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                    <p className="text-brand-text-muted mb-5">{service.description}</p>
                    <a href={`/services/${service.slug}/`} className="mt-auto inline-flex items-center gap-2 font-semibold text-brand-blue-mid hover:underline">
                      Service details <span className="sr-only">for {service.title}</span><ArrowRight aria-hidden="true" className="w-4 h-4" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <a href={servicesUrl || '/services/'} className="inline-flex items-center gap-2 mt-7 font-semibold text-brand-blue-mid hover:underline">
              View all cleaning services <ArrowRight aria-hidden="true" className="w-4 h-4" />
            </a>
          </div>
        </section>
      )}

      <section aria-labelledby="home-about" className="container mx-auto px-6 py-14 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <h2 id="home-about" className="text-3xl md:text-4xl mb-4">About Safai</h2>
            <p className="text-brand-text-muted mb-4">Safai Services Ltd provides residential and commercial cleaning. We help households, workplaces and property teams agree a clean that fits their space, schedule and priorities.</p>
            <p className="text-brand-text-muted mb-5">We take enquiries for one-off and regular cleaning. Availability depends on your postcode, service and preferred date.</p>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              <a href={wordpress?.sitePages?.about?.url || '/about/'} className="font-semibold text-brand-blue-mid hover:underline">More about Safai</a>
              <a href={coverageUrl || '/coverage/'} className="font-semibold text-brand-blue-mid hover:underline">Check service areas</a>
            </div>
          </div>
          <div className="rounded-xl bg-brand-off-white p-5 sm:p-8">
            <h2 className="text-2xl md:text-3xl mb-5">Why choose Safai?</h2>
            <ul className="grid gap-5">
              {reasons.map(({icon: Icon, title, copy}) => (
                <li key={title} className="flex gap-4">
                  <Icon aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-brand-blue-mid" />
                  <div>
                    <h3 className="font-bold mb-1">{title}</h3>
                    <p className="text-brand-text-muted">{copy}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="home-how-it-works" className="border-y border-brand-blue-pale bg-brand-off-white py-12 md:py-16">
        <div className="container mx-auto px-6">
          <h2 id="home-how-it-works" className="text-3xl md:text-4xl mb-6">How it works</h2>
          <ol className="grid gap-6 md:grid-cols-3">
            <li><h3 className="font-bold mb-2">Tell us what you need</h3><p className="text-brand-text-muted">Send your postcode, property details and preferred date.</p></li>
            <li><h3 className="font-bold mb-2">Review your quote</h3><p className="text-brand-text-muted">We confirm availability and agree the work, price and access arrangements with you.</p></li>
            <li><h3 className="font-bold mb-2">Confirm your clean</h3><p className="text-brand-text-muted">Once you accept the quote, we agree the booking and carry out the listed tasks.</p></li>
          </ol>
          <a href={wordpress?.sitePages?.faq?.url || '/faq/'} className="inline-block mt-6 font-semibold text-brand-blue-mid hover:underline">Read the cleaning FAQs</a>
        </div>
      </section>
    </>
  );
};

const HomePage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Ticker />
        {wordpress ? <HomeOverview /> : <><Services /><WhyUs /><Process /><Areas /><About /></>}

        {/* CTA Band */}
        <section className="bg-linear-to-br from-brand-blue-mid to-brand-blue-deep py-24 relative overflow-hidden text-center">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-green-sage/10 rounded-full blur-3xl -translate-y-1/2"></div>
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="container mx-auto px-6 relative z-10"
          >
            <span className="inline-block bg-white/10 text-brand-green-light text-base font-bold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-6">Ready to Get Started?</span>
            <h2 className="text-white text-4xl font-bold mb-6">Request a Free Cleaning Quote</h2>
            <p className="text-white/70 max-w-xl mx-auto mb-10 text-lg">Request a quote and confirm the included work, price and availability with our team.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href={quoteUrl || '#contact'} className="bg-white text-brand-blue-mid hover:bg-brand-blue-pale px-10 py-4 rounded font-bold uppercase tracking-widest text-base transition-all flex items-center gap-3 shadow-xl">
                <Mail className="w-5 h-5" />
                Request a Quote
              </a>
              <a href="https://wa.me/447821541835?text=Hello%20%F0%9F%91%8B%0AWelcome%20to%20Safai%20Cleaning%20Services.%0A%0AThank%20you%20for%20contacting%20us!%20We%20specialize%20in%20professional%20cleaning%20services%20tailored%20to%20your%20needs.%0A%0A%F0%9F%93%85%20You%20can%20book%20a%20service%0A%F0%9F%92%AC%20Request%20a%20quote%0A%F0%9F%A7%B9%20Ask%20about%20our%20cleaning%20packages%0A%0AHow%20can%20we%20assist%20you%20today%3F" target="_blank" rel="noopener noreferrer" className="border border-white/30 hover:border-white text-white px-10 py-4 rounded font-bold uppercase tracking-widest text-base transition-all flex items-center gap-3 backdrop-blur-sm">
                <MessageSquare className="w-5 h-5" />
                WhatsApp Us Now
              </a>
            </div>
          </motion.div>
        </section>

        {!wordpress && <><Contact /><FAQ /></>}
      </main>
      <Footer />

      {/* Floating WhatsApp FAB */}
      <a 
        href="https://wa.me/447821541835?text=Hello%20%F0%9F%91%8B%0AWelcome%20to%20Safai%20Cleaning%20Services.%0A%0AThank%20you%20for%20contacting%20us!%20We%20specialize%20in%20professional%20cleaning%20services%20tailored%20to%20your%20needs.%0A%0A%F0%9F%93%85%20You%20can%20book%20a%20service%0A%F0%9F%92%AC%20Request%20a%20quote%0A%F0%9F%A7%B9%20Ask%20about%20our%20cleaning%20packages%0A%0AHow%20can%20we%20assist%20you%20today%3F"
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-40 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform animate-bounce-slow group"
      >
        <div className="absolute right-16 bg-brand-blue-deep text-white text-base font-bold px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Chat with us!
        </div>
        <MessageSquare className="text-white w-7 h-7" />
      </a>

      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

const RouteScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
      return () => cancelAnimationFrame(frame);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
};

const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollToTop}
          className="fixed bottom-28 right-8 z-40 bg-brand-blue-deep text-white p-4 rounded-full shadow-2xl hover:bg-brand-blue-bright transition-colors group"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-grow pt-32 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-brand-blue-deep mb-8">Privacy Policy</h1>
          <div className="space-y-6 text-brand-text-muted leading-relaxed">
            <p className="text-base">Last updated: March 2026</p>
            <p>Safai Services Ltd ("we", "our", or "us") respects your privacy and is committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.</p>
            
            <h2 className="text-2xl font-bold text-brand-blue-deep mt-8 mb-4">1. Information We Collect</h2>
            <p>We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Identity Data</strong> includes first name, last name, username or similar identifier.</li>
              <li><strong>Contact Data</strong> includes billing address, delivery address, email address and telephone numbers.</li>
              <li><strong>Technical Data</strong> includes internet protocol (IP) address, your login data, browser type and version, time zone setting and location, browser plug-in types and versions, operating system and platform, and other technology on the devices you use to access this website.</li>
              <li><strong>Usage Data</strong> includes information about how you use our website, products and services.</li>
            </ul>

            <h2 className="text-2xl font-bold text-brand-blue-deep mt-8 mb-4">2. How We Use Your Information</h2>
            <p>We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Where we need to perform the contract we are about to enter into or have entered into with you.</li>
              <li>Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.</li>
              <li>Where we need to comply with a legal obligation.</li>
            </ul>

            <h2 className="text-2xl font-bold text-brand-blue-deep mt-8 mb-4">3. Data Security</h2>
            <p>We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorised way, altered or disclosed. In addition, we limit access to your personal data to those employees, agents, contractors and other third parties who have a business need to know.</p>

            <h2 className="text-2xl font-bold text-brand-blue-deep mt-8 mb-4">4. Your Legal Rights</h2>
            <p>Under certain circumstances, you have rights under data protection laws in relation to your personal data, including the right to request access, correction, erasure, restriction, transfer, to object to processing, to portability of data and (where the lawful ground of processing is consent) to withdraw consent.</p>

            <h2 className="text-2xl font-bold text-brand-blue-deep mt-8 mb-4">5. Contact Us</h2>
            <p>If you have any questions about this privacy policy or our privacy practices, please contact us at:</p>
            <ul className="list-none space-y-2 mt-4">
              <li>Email: info@safaicleaningservices.co.uk</li>
              <li>Phone: 07821541835</li>
              <li>Address: 128 City Road, London, EC1V 2NX</li>
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

const TermsOfService = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-grow pt-32 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-brand-blue-deep mb-8">Terms of Service</h1>
          <div className="space-y-6 text-brand-text-muted leading-relaxed">
            <p className="text-base">Last updated: March 2026</p>
            <p>Please read these terms of service ("terms", "terms of service") carefully before using the safaicleaningservices.co.uk website (the "service") operated by Safai Services Ltd ("us", 'we", "our").</p>
            
            <h2 className="text-2xl font-bold text-brand-blue-deep mt-8 mb-4">1. Conditions of Use</h2>
            <p>We will provide their services to you, which are subject to the conditions stated below in this document. Every time you visit this website, use its services or make a purchase, you accept the following conditions. This is why we urge you to read them carefully.</p>

            <h2 className="text-2xl font-bold text-brand-blue-deep mt-8 mb-4">2. Privacy Policy</h2>
            <p>Before you continue using our website we advise you to read our privacy policy regarding our user data collection. It will help you better understand our practices.</p>

            <h2 className="text-2xl font-bold text-brand-blue-deep mt-8 mb-4">3. Copyright</h2>
            <p>Content published on this website (digital downloads, images, texts, graphics, logos) is the property of Safai Services Ltd and/or its content creators and protected by international copyright laws. The entire compilation of the content found on this website is the exclusive property of Safai Services Ltd.</p>

            <h2 className="text-2xl font-bold text-brand-blue-deep mt-8 mb-4">4. Communications</h2>
            <p>The entire communication with us is electronic. Every time you send us an email or visit our website, you are going to be communicating with us. You hereby consent to receive communications from us. If you subscribe to the news on our website, you are going to receive regular emails from us. We will continue to communicate with you by posting news and notices on our website and by sending you emails.</p>

            <h2 className="text-2xl font-bold text-brand-blue-deep mt-8 mb-4">5. Applicable Law</h2>
            <p>By visiting this website, you agree that the laws of the United Kingdom, without regard to principles of conflict laws, will govern these terms of service, or any dispute of any sort that might come between Safai Services Ltd and you, or its business partners and associates.</p>

            <h2 className="text-2xl font-bold text-brand-blue-deep mt-8 mb-4">6. Disputes</h2>
            <p>Contact us to discuss a concern. These website terms do not limit your statutory consumer rights.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

const CookiePolicy = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-grow pt-32 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-brand-blue-deep mb-8">Cookie Policy</h1>
          <div className="space-y-6 text-brand-text-muted leading-relaxed">
            <p className="text-base">Last updated: March 2026</p>
            <p>This Cookie Policy explains how Safai Services Ltd ("we", "us", and "our") uses cookies and similar technologies to recognize you when you visit our website at safaicleaningservices.co.uk ("Website"). It explains what these technologies are and why we use them, as well as your rights to control our use of them.</p>
            
            <h2 className="text-2xl font-bold text-brand-blue-deep mt-8 mb-4">1. What are cookies?</h2>
            <p>Cookies are small data files that are placed on your computer or mobile device when you visit a website. Cookies are widely used by website owners in order to make their websites work, or to work more efficiently, as well as to provide reporting information.</p>

            <h2 className="text-2xl font-bold text-brand-blue-deep mt-8 mb-4">2. Why do we use cookies?</h2>
            <p>We use first and third-party cookies for several reasons. Some cookies are required for technical reasons in order for our Website to operate, and we refer to these as "essential" or "strictly necessary" cookies. Other cookies also enable us to track and target the interests of our users to enhance the experience on our Online Properties. Third parties serve cookies through our Website for advertising, analytics and other purposes.</p>

            <h2 className="text-2xl font-bold text-brand-blue-deep mt-8 mb-4">3. Types of cookies we use</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Essential website cookies:</strong> These cookies are strictly necessary to provide you with services available through our Website and to use some of its features, such as access to secure areas.</li>
              <li><strong>Performance and functionality cookies:</strong> These cookies are used to enhance the performance and functionality of our Website but are non-essential to their use. However, without these cookies, certain functionality (like videos) may become unavailable.</li>
              <li><strong>Analytics and customization cookies:</strong> These cookies collect information that is used either in aggregate form to help us understand how our Website is being used or how effective our marketing campaigns are, or to help us customize our Website for you.</li>
            </ul>

            <h2 className="text-2xl font-bold text-brand-blue-deep mt-8 mb-4">4. How can I control cookies?</h2>
            <p>You have the right to decide whether to accept or reject cookies. You can exercise your cookie rights by setting your preferences in the Cookie Consent Manager. The Cookie Consent Manager allows you to select which categories of cookies you accept or reject. Essential cookies cannot be rejected as they are strictly necessary to provide you with services.</p>
            <p>You can also set or amend your web browser controls to accept or refuse cookies. If you choose to reject cookies, you may still use our website though your access to some functionality and areas of our website may be restricted.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

function WordPressPolicy({slug, fallback}: {slug: string; fallback: ReactNode}) {
  const page = wordpress?.policies[slug];
  if (!page) return fallback;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-grow pt-32 pb-20 px-6">
        <article className="safai-policy max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-brand-blue-deep mb-8">{page.title}</h1>
          <div dangerouslySetInnerHTML={{__html: page.html}} />
        </article>
      </main>
      <Footer />
    </div>
  );
}

const LoadingScreen = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white text-brand-blue-deep"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <div className="font-serif text-4xl md:text-5xl font-extrabold mb-4">Safai Services</div>
        <div className="text-brand-blue-mid tracking-[0.3em] uppercase text-base mb-8 font-semibold">Welcome</div>
        
        <div className="flex items-center justify-center gap-2">
          <motion.div 
            animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1, repeat: Infinity, delay: 0 }}
            className="w-2.5 h-2.5 rounded-full bg-brand-blue-mid"
          />
          <motion.div 
            animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
            className="w-2.5 h-2.5 rounded-full bg-brand-blue-mid"
          />
          <motion.div 
            animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
            className="w-2.5 h-2.5 rounded-full bg-brand-blue-mid"
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setIsVisible(false);
  };

  const declineCookies = () => {
    localStorage.setItem('cookie-consent', 'declined');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 md:p-6 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] z-[100] flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="text-sm md:text-base text-gray-600 max-w-4xl">
        This site stores your choice about this notice in your browser. The optional Google map loads when you select “Load Google Map”. Read our <Link to="/cookie-policy" className="text-brand-blue-mid underline hover:text-brand-blue-deep">Cookie Policy</Link> for more information.
      </div>
          <div className="flex items-center gap-3 shrink-0 w-full md:w-auto">
        <button 
          onClick={declineCookies}
          className="flex-1 md:flex-none px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
        >
          Decline
        </button>
        <button 
          onClick={acceptCookies}
          className="flex-1 md:flex-none px-4 py-2 bg-brand-blue-mid text-white rounded-lg text-sm font-medium hover:bg-brand-blue-deep transition-colors"
        >
          Acknowledge
        </button>
      </div>
    </div>
  );
};

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fallback = document.getElementById('safai-wordpress-fallback');
    if (fallback) fallback.hidden = true;

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen key="loading" />}
      </AnimatePresence>
      <RouteScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
        {wordpress && (
          <Route path="/contact" element={<><Navbar /><main className="pt-20"><Contact standalone /></main><Footer /></>} />
        )}
        <Route path="/privacy-policy" element={<WordPressPolicy slug="privacy-policy" fallback={<PrivacyPolicy />} />} />
        <Route path="/terms-of-service" element={<WordPressPolicy slug="terms-of-service" fallback={<TermsOfService />} />} />
        <Route path="/cookie-policy" element={<WordPressPolicy slug="cookie-policy" fallback={<CookiePolicy />} />} />
      </Routes>
      <ScrollToTopButton />
      <CookieBanner />
    </Router>
  );
}
