import type { CounterItem } from "@/components/blocks/Counters";
import type { GalleryImage } from "@/components/blocks/Gallery";
import type { NavIconName } from "@/lib/navigation";

export const heroContent = {
  watermark: "sree balaji institute of science and technology",
  watermarkSubtitle: "What the World Needs Begins Here",
  eyebrow: "Welcome to Sree Balaji Institute of Science and Technology",
  title: "Highly Qualified Faculties Will Guide You for Career Growth",
  campusTourLabel: "About Us",
  campusTourHref: "/about",
  applyHref: "/contact",
  /** Auto-advance interval for main banner carousel (ms) */
  bannerIntervalMs: 6500,
  /** Tablet & desktop hero (primary slide) */
  buildingImage: "/images/hero-desktop.jpg",
  /** Mobile-only hero (primary slide) */
  heroMobileImage: "/images/hero-campus-mobile.jpg",
  banners: [
    {
      id: "primary",
      alt: "SBIST students looking toward the future",
      desktopSrc: "/images/hero-desktop.jpg",
      mobileSrc: "/images/hero-campus-mobile.jpg",
      desktopObjectPosition: "object-[center_35%]",
      mobileObjectPosition: "object-[50%_30%]",
      /** Soft sky fade so watermark reads in open sky */
      skyMask: true,
      showWatermark: true,
    },
    {
      id: "campus",
      alt: "SBIST admission open 2025-26 - Sree Balaji Institute of Science and Technology",
      desktopSrc: "/images/main-academic-block2.jpg",
      mobileSrc: "/images/main-academic-block1.jpg",
      desktopObjectPosition: "object-center",
      mobileObjectPosition: "object-center",
      /** Designed poster - skip image optimizer soft-compression */
      graphicBanner: true,
      skyMask: false,
      showWatermark: false,
    },
    {
      id: "auditorium",
      alt: "SBIST auditorium",
      desktopSrc: "/images/Gallery/auditorium.JPG",
      mobileSrc: "/images/Gallery/auditorium.JPG",
      desktopObjectPosition: "object-center",
      mobileObjectPosition: "object-center",
      skyMask: false,
      showWatermark: false,
    },
    {
      id: "lecture-hall",
      alt: "Modern lecture classroom",
      desktopSrc: "/images/Gallery/Classroom.JPG",
      mobileSrc: "/images/Gallery/Classroom.JPG",
      desktopObjectPosition: "object-center",
      mobileObjectPosition: "object-center",
      skyMask: false,
      showWatermark: false,
    },
    {
      id: "it-laboratory",
      alt: "Modern computer laboratory",
      desktopSrc: "/images/Gallery/computer-lab.JPG",
      mobileSrc: "/images/Gallery/computer-lab.JPG",
      desktopObjectPosition: "object-center",
      mobileObjectPosition: "object-center",
      skyMask: false,
      showWatermark: false,
    },
    {
      id: "computing",
      alt: "Computing facilities",
      desktopSrc: "/images/Gallery/computer1.JPG",
      mobileSrc: "/images/Gallery/computer1.JPG",
      desktopObjectPosition: "object-center",
      mobileObjectPosition: "object-center",
      skyMask: false,
      showWatermark: false,
    },
    {
      id: "electrical",
      alt: "Electrical engineering laboratory",
      desktopSrc: "/images/Gallery/electricallab.jpg",
      mobileSrc: "/images/Gallery/electricallab.jpg",
      desktopObjectPosition: "object-center",
      mobileObjectPosition: "object-center",
      skyMask: false,
      showWatermark: false,
    },
    {
      id: "walkways",
      alt: "Campus hallway and spaces",
      desktopSrc: "/images/Gallery/interior3.JPG",
      mobileSrc: "/images/Gallery/interior3.JPG",
      desktopObjectPosition: "object-center",
      mobileObjectPosition: "object-center",
      skyMask: false,
      showWatermark: false,
    },
    {
      id: "academic-block",
      alt: "Main academic block side view",
      desktopSrc: "/images/Gallery/main-building-side.JPG",
      mobileSrc: "/images/Gallery/main-building-side.JPG",
      desktopObjectPosition: "object-center",
      mobileObjectPosition: "object-center",
      skyMask: false,
      showWatermark: false,
    },
    {
      id: "mechanical",
      alt: "Mechanical engineering workshop",
      desktopSrc: "/images/mechanical.jpg",
      mobileSrc: "/images/mechanical.jpg",
      desktopObjectPosition: "object-center",
      mobileObjectPosition: "object-center",
      skyMask: false,
      showWatermark: false,
    },
    {
      id: "campus-life",
      alt: "SBIST central library",
      desktopSrc: "/images/Library_AI.jpg",
      mobileSrc: "/images/Library_AI.jpg",
      desktopObjectPosition: "object-center",
      mobileObjectPosition: "object-center",
      skyMask: false,
      showWatermark: false,
    },
    {
      id: "freshers-day",
      alt: "Students at Freshers Day celebration",
      desktopSrc: "/images/freshers-day.jpg",
      mobileSrc: "/images/freshers-day.jpg",
      desktopObjectPosition: "object-center",
      mobileObjectPosition: "object-center",
      skyMask: false,
      showWatermark: false,
    },
  ],
};

/** Shared local imagery from public/images */
export const stockImages = {
  campus: "/images/hero-campus.jpg",
  library: "/images/Library_AI.jpg",
  graduation: "/images/Gallery/slide-2.jpg",
  sports: "/images/mechanical.jpg",
  students: "/images/students-library.jpg",
};

export const aboutContent = {
  eyebrow: "About Our Institute",
  title: "Empowering Students to Lead the Future",
  paragraphs: [
    "Sree Balaji Institute of Science and Technology is an AICTE-approved college in Chromepet, Chennai. We offer undergraduate programs in engineering, management and computer applications, with a focus on strong fundamentals and practical, industry-ready skills.",
    "Our campus brings together experienced faculty, modern laboratories and a supportive academic environment. Through structured teaching, hands-on training and career guidance, we help students grow into capable engineers and professionals.",
  ],
  highlights: [
    "Qualified Faculty with Industry Experience",
    "Modern Laboratories & Research Infrastructure",
    "Structured Academic & Research Goals",
  ],
  stat: {
    value: "Shaping Tomorrow's Engineers",
    label: "Today, at SBIST",
    description:
      "Through dedicated teaching, hands-on learning and strong values, we help students turn ambition into lasting success.",
  },
  images: {
    primary: "/images/auditorium.JPG",
    secondary: "/images/computer-lab.JPG",
  },
};

export type Department = {
  title: string;
  description: string;
  image: string;
  href: string;
  degree: string;
  icon: NavIconName;
  duration: string;
  category: "engineering" | "management" | "applications" | "science" | "humanities";
};

/** All academic departments shown on home /departments navigation. */
export const departments = [
  {
    title: "Computer Science",
    description:
      "The School of Computing has experienced faculty members with industry experience and well equipped laboratories.",
    image: "/images/computer-lab.JPG",
    href: "/departments/computer-science",
    degree: "B.Tech Computer Science",
    icon: "cse",
    duration: "4 Years",
    category: "engineering",
  },
  {
    title: "Electronics and Communication Engineering",
    description:
      "The electronics engineers prepared to make the world eco friendly through innovation and sustainable design.",
    image: "/images/lab2.JPG",
    href: "/departments/electronics-and-communication-engineering",
    degree: "B.Tech Electronics and Communication Engineering",
    icon: "ece",
    duration: "4 Years",
    category: "engineering",
  },
  {
    title: "Information and Communication Technology",
    description:
      "Focused on networks, communication systems and modern IT infrastructure with practical lab-based learning.",
    image: "/images/computer1.JPG",
    href: "/departments/information-and-communication-technology",
    degree: "B.Tech Information and Communication Technology",
    icon: "ict",
    duration: "4 Years",
    category: "engineering",
  },
  {
    title: "Mechanical Engineering",
    description:
      "The School of Mechanical Engineering is one of the pioneering departments of our institute.",
    image: "/images/lab4.JPG",
    href: "/departments/mechanical-engineering",
    degree: "B.Tech Mechanical Engineering",
    icon: "mechanical",
    duration: "4 Years",
    category: "engineering",
  },
  {
    title: "Civil Engineering",
    description:
      "The department of Civil Engineering is committed to the task of providing quality education, which will transform the students into efficient and successful engineers.",
    image: "/images/civil_eng.jpg",
    href: "/departments/civil-engineering",
    degree: "B.Tech Civil Engineering",
    icon: "civil",
    duration: "4 Years",
    category: "engineering",
  },
  {
    title: "Biomedical Engineering",
    description:
      "Combining engineering principles with medical sciences to prepare students for healthcare technology and device innovation.",
    image: "/images/lab5.JPG",
    href: "/departments/biomedical-engineering",
    degree: "B.Tech Biomedical Engineering",
    icon: "biomedical",
    duration: "4 Years",
    category: "engineering",
  },
  {
    title: "Physics",
    description:
      "Strengthens scientific foundations for engineering programmes through conceptual clarity and laboratory practice.",
    image: "/images/lab.JPG",
    href: "/departments/physics",
    degree: "Department of Physics",
    icon: "research",
    duration: "Core",
    category: "science",
  },
  {
    title: "Chemistry",
    description:
      "Supports engineering education with applied chemistry concepts, materials awareness and laboratory skills.",
    image: "/images/lab3.JPG",
    href: "/departments/chemistry",
    degree: "Department of Chemistry",
    icon: "research",
    duration: "Core",
    category: "science",
  },
  {
    title: "Maths",
    description:
      "Provides the analytical backbone for engineering and technology programmes through rigorous mathematical foundations.",
    image: "/images/Classroom.JPG",
    href: "/departments/maths",
    degree: "Department of Mathematics",
    icon: "programs",
    duration: "Core",
    category: "science",
  },
  {
    title: "Languages",
    description:
      "Builds communication competence for academic writing, presentations and professional interaction.",
    image: "/images/Classroom4.JPG",
    href: "/departments/languages",
    degree: "Department of Languages",
    icon: "library",
    duration: "Core",
    category: "humanities",
  },
  {
    title: "Computer Applications",
    description:
      "A Bachelor of Computer Applications pathway covering software development, databases and applied computing for IT careers.",
    image: "/images/computer2.JPG",
    href: "/departments/computer-applications",
    degree: "BCA",
    icon: "bca",
    duration: "3 Years",
    category: "applications",
  },
  {
    title: "Management",
    description:
      "A Bachelor of Business Administration pathway focused on management fundamentals, entrepreneurship and industry-ready business skills.",
    image: "/images/entrepreneur-summit.jpg",
    href: "/departments/management",
    degree: "BBA",
    icon: "bba",
    duration: "3 Years",
    category: "management",
  },
] satisfies Department[];

/** Degree-granting programmes used by All Programs, academics and admission forms. */
export const degreePrograms = departments.filter(
  (dept) =>
    dept.category === "engineering" ||
    dept.category === "management" ||
    dept.category === "applications",
);

export const counterItems: CounterItem[] = [
  { headline: "Excellence", label: "Quality engineering education" },
  { headline: "Innovation", label: "Learning beyond the classroom" },
  { headline: "Opportunity", label: "A fresh start for ambitious minds" },
  { headline: "Growth", label: "Skills for a successful career" },
];

export const notices = [
  {
    title: "Freshers' Day Coming Soon",
    date: "Coming Soon",
    ref: "SBIST/SBSB/FRESHERS/2026",
    href: "/sbsb#events",
  },
  {
    title: "Online Admissions Are Open",
    date: "Apply Now",
    ref: "SBIST/SBIOL/ADM/2026",
    href: "/sbiol",
  },
  {
    title: "Project Expo - Tech Fusion",
    date: "December 2026",
    ref: "SBIST/CSE/TECHFUSION/2026",
    href: "/academics#admissions",
  },
  {
    title: "1st International Conference for Computer Science",
    date: "December 2026",
    ref: "SBIST/CSE/ICCSE/2026",
    href: "/academics#admissions",
  },
];

export const galleryImages: GalleryImage[] = [
  {
    src: "/images/main-building-side.JPG",
    alt: "Main Campus",
    caption: "Academic block",
  },
  {
    src: "/images/Library_AI.jpg",
    alt: "Central Library",
    caption: "Study spaces & resources",
  },
  {
    src: "/images/Classroom.JPG",
    alt: "Lecture Hall",
    caption: "Modern classrooms",
  },
  {
    src: "/images/computer-lab.JPG",
    alt: "Computer Lab",
    caption: "Hands-on computing",
  },
  {
    src: "/images/workstation-quotes.JPG",
    alt: "Library Study Hall",
    caption: "Focused learning spaces",
  },
  {
    src: "/images/lab.JPG",
    alt: "Engineering Lab",
    caption: "Practical engineering",
  },
];

export type CampusLifeTile = {
  id: string;
  title: string;
  description: string;
  image: string;
  href?: string;
};

export const campusLifeContent = {
  eyebrow: "Campus Life",
  title: "Discover Campus Life",
  viewAllHref: "/campus-life",
  tiles: [
    {
      id: "campus",
      title: "Main Academic Block",
      description:
        "Our central campus building houses lecture halls, faculty offices and student services - the heart of daily life at SBIST.",
      image: "/images/main-building-side.JPG",
      href: "/campus-life#campus",
    },
    {
      id: "library",
      title: "Central Library",
      description:
        "A quiet, well-stocked library with digital resources, journals and study spaces for focused learning.",
      image: "/images/Library_AI.jpg",
      href: "/campus-life#library",
    },
    {
      id: "lecture",
      title: "Modern Lecture Halls",
      description:
        "Spacious, technology-enabled classrooms designed for interactive teaching and collaborative learning.",
      image: "/images/Classroom.JPG",
      href: "/campus-life#lecture",
    },
    {
      id: "lab",
      title: "Engineering Laboratories",
      description:
        "Hands-on labs equipped for engineering, management and computer applications programs with industry-standard tools.",
      image: "/images/lab.JPG",
      href: "/campus-life#lab",
    },
    {
      id: "graduation",
      title: "Graduation & Convocation",
      description:
        "Celebrating milestones as our graduates step into engineering careers across India and abroad.",
      image: "/images/auditorium.JPG",
      href: "/campus-life#graduation",
    },
    {
      id: "sports",
      title: "Sports, Arts & Culture",
      description:
        "Outdoor grounds for cricket and volleyball, dance and arts clubs and cultural events - a vibrant campus life beyond the classroom.",
      image: "/images/campus-sports.jpg",
      href: "/campus-life#sports",
    },
  ] satisfies CampusLifeTile[],
};

export const contactContent = {
  address: "No. 7, Works Road, Chromepet, Chennai - 600044",
  email: "officesbist@gmail.com",
  phones: ["98400 55185", "91501 35754"] as const,
  admissionEmail: "admissions@sbist.edu.in",
  admissionPhones: [
    "98400 55185",
    "91501 35754",
    "93613 37218",
    "93613 37267",
    "63856 01883",
  ] as const,
};

export const foundersNoteContent = {
  quote:
    "SBIST gave me more than classroom learning. The faculty guide you personally, the labs let you practice what you study and the campus environment keeps you motivated to grow every day.",
  name: "Bhavana",
  title: "B.Tech Information and Communication Technology",
  readMoreHref: "/about",
};

export const upcomingEventsContent = {
  eyebrow: "Upcoming Events",
  title: "Join Our Latest Events",
  viewMoreHref: "/sbsb#events",
  events: [
    {
      title: "SBSB Fest",
      date: "August 22, 2026",
      time: "09:00 AM - 06:00 PM",
      location: "SBIST Campus, Chromepet",
      image: "/images/cultural-fest.jpg",
      href: "/sbsb#events",
    },
    {
      title: "Sports Meet",
      date: "September 12, 2026",
      time: "08:00 AM - 05:00 PM",
      location: "SBIST Sports Grounds, Chennai",
      image: "/images/campus-sports.jpg",
      href: "/sbsb#events",
    },
    {
      title: "Freshers’ Day",
      date: "July 25, 2026",
      time: "10:00 AM - 02:00 PM",
      location: "SBIST Main Auditorium, Chennai",
      image: "/images/freshers-day.jpg",
      href: "/sbsb#events",
    },
    {
      title: "Annual Cultural Festival",
      date: "October 18, 2026",
      time: "11:00 AM - 08:00 PM",
      location: "SBIST Auditorium & Campus Grounds",
      image: "/images/annual-cultural-fest.jpg",
      href: "/sbsb#events",
    },
    {
      title: "Entrepreneurship Summit",
      date: "November 7, 2026",
      time: "09:30 AM - 04:30 PM",
      location: "SBIST Innovation Hub, Chennai",
      image: "/images/entrepreneur-summit.jpg",
      href: "/sbsb#events",
    },
    {
      title: "Community Programs",
      date: "December 5, 2026",
      time: "09:00 AM - 01:00 PM",
      location: "SBIST Outreach Initiatives, Chennai",
      image: "/images/community-programs.jpg",
      href: "/sbsb#events",
    },
  ],
};

export type HomeGalleryItem = {
  src: string;
  alt: string;
  label: string;
};

/** Homepage gallery scroll - curated photos from the campus gallery */
export const homeGalleryContent = {
  eyebrow: "Campus Gallery",
  title: "A Look Inside SBIST",
  description:
    "Scroll through labs, classrooms and campus life - then explore the full gallery for more.",
  viewMoreHref: "/campus-life#gallery",
  viewMoreLabel: "View full gallery",
  items: [
    {
      src: "/images/Gallery/auditorium.JPG",
      alt: "SBIST auditorium",
      label: "Auditorium",
    },
    {
      src: "/images/Gallery/civil.jpg",
      alt: "Civil engineering laboratory",
      label: "Civil Lab",
    },
    {
      src: "/images/Gallery/Classroom.JPG",
      alt: "Modern lecture classroom",
      label: "Lecture Hall",
    },
    {
      src: "/images/Gallery/computer1.JPG",
      alt: "Computing facilities",
      label: "Computing",
    },
    {
      src: "/images/Gallery/computer-lab.JPG",
      alt: "Modern computer laboratory",
      label: "IT Laboratory",
    },
    {
      src: "/images/Gallery/electricallab.jpg",
      alt: "Electrical engineering laboratory",
      label: "Electrical",
    },
    {
      src: "/images/Gallery/interior3.JPG",
      alt: "Campus hallway and spaces",
      label: "Walkways",
    },
    {
      src: "/images/Gallery/main-building-side.JPG",
      alt: "Main academic block side view",
      label: "Academic Block",
    },
    {
      src: "/images/mechanical.jpg",
      alt: "Mechanical engineering workshop",
      label: "Mechanical",
    },
    {
      src: "/images/Gallery/slide-1.jpg",
      alt: "Campus highlight view",
      label: "Campus Life",
    },
    {
      src: "/images/freshers-day.jpg",
      alt: "Students at Freshers Day celebration",
      label: "Freshers Day",
    },
  ] satisfies HomeGalleryItem[],
};

export type CampusLifeGalleryItem = {
  src: string;
  alt: string;
  label: string;
};

/** Full campus life gallery carousel - all photos from /images/Gallery (excl. *-mobile) */
export const campusLifeGalleryContent = {
  eyebrow: "Photo & Video Gallery",
  title: "Campus facilities and institutional moments",
  description:
    "Browse academic spaces, laboratories and campus facilities. For student-led event galleries, visit SBSB signature events.",
  items: [
    { src: "/images/Gallery/auditorium.JPG", alt: "SBIST auditorium", label: "Auditorium" },
    { src: "/images/Gallery/civil.jpg", alt: "Civil engineering laboratory", label: "Civil Lab" },
    { src: "/images/Gallery/Classroom.JPG", alt: "Modern lecture classroom", label: "Lecture Hall" },
    { src: "/images/Gallery/Classroom2.JPG", alt: "Students in classroom learning", label: "Active Learning" },
    { src: "/images/Gallery/Classroom3.JPG", alt: "Technology-enabled classroom", label: "Smart Classroom" },
    { src: "/images/Gallery/Classroom4.JPG", alt: "Campus classroom interior", label: "Learning Spaces" },
    { src: "/images/Gallery/computer.jpg", alt: "Computing facilities", label: "Computing" },
    { src: "/images/Gallery/computer1.JPG", alt: "Computer lab workstations", label: "Computer Lab" },
    { src: "/images/Gallery/computer2.JPG", alt: "Students at computer terminals", label: "Digital Skills" },
    { src: "/images/Gallery/computer-lab.JPG", alt: "Modern computer laboratory", label: "IT Laboratory" },
    { src: "/images/Gallery/computer-lab2.JPG", alt: "Computer lab seating rows", label: "Lab Practice" },
    { src: "/images/Gallery/computer-lab-board.JPG", alt: "Computer lab with instructional board", label: "Guided Practice" },
    { src: "/images/Gallery/electrical.jpg", alt: "Electrical engineering facilities", label: "Electrical" },
    { src: "/images/Gallery/electricallab.jpg", alt: "Electrical engineering laboratory", label: "Electrical Lab" },
    { src: "/images/Gallery/electricallab1.jpg", alt: "Electrical lab equipment", label: "Power Systems" },
    { src: "/images/Gallery/electricallab2.jpg", alt: "Students in electrical lab", label: "Circuit Work" },
    { src: "/images/Gallery/electricallab3.jpg", alt: "Electrical lab benches", label: "Hands-On Circuits" },
    { src: "/images/Gallery/electricallab4.jpg", alt: "Electrical laboratory setup", label: "Lab Ready" },
    { src: "/images/Gallery/interior.JPG", alt: "Campus interior corridor", label: "Campus Interior" },
    { src: "/images/Gallery/interior2.JPG", alt: "Academic building interior", label: "Inside Campus" },
    { src: "/images/Gallery/interior3.JPG", alt: "Campus hallway and spaces", label: "Walkways" },
    { src: "/images/Gallery/interior4.JPG", alt: "Building interior details", label: "Architecture" },
    { src: "/images/Gallery/interior5.JPG", alt: "Campus interior view", label: "Spaces to Grow" },
    { src: "/images/Gallery/interior6.JPG", alt: "Campus common area", label: "Common Spaces" },
    { src: "/images/Gallery/lab.JPG", alt: "Engineering laboratory", label: "Engineering Lab" },
    { src: "/images/Gallery/lab2.JPG", alt: "Laboratory workstations", label: "Lab Work" },
    { src: "/images/Gallery/lab3.JPG", alt: "Students collaborating in lab", label: "Build Side by Side" },
    { src: "/images/Gallery/lab4.JPG", alt: "Hands-on laboratory session", label: "Experiment" },
    { src: "/images/Gallery/lab5.JPG", alt: "Engineering lab equipment", label: "Tools & Practice" },
    { src: "/images/Gallery/legend-map.JPG", alt: "Campus legend map", label: "Campus Map" },
    { src: "/images/Gallery/logo.JPG", alt: "SBIST logo display", label: "Our Identity" },
    { src: "/images/Gallery/main-building-front.JPG", alt: "Main building front elevation", label: "Main Building" },
    { src: "/images/Gallery/main-building-side.JPG", alt: "Main academic block side view", label: "Academic Block" },
    { src: "/images/Gallery/mechanical.jpg", alt: "Mechanical engineering workshop", label: "Mechanical" },
    { src: "/images/Gallery/quotes1.JPG", alt: "Inspirational campus display", label: "Inspiration" },
    { src: "/images/Gallery/quotes2.JPG", alt: "Campus motivational wall", label: "Words to Live By" },
    { src: "/images/Gallery/reception.JPG", alt: "Campus reception area", label: "Welcome Desk" },
    { src: "/images/Gallery/slide-1.jpg", alt: "Campus highlight view", label: "Campus Life" },
    { src: "/images/Gallery/slide-2.jpg", alt: "Campus facility highlight", label: "Our Facilities" },
    { src: "/images/Gallery/slide-3.jpg", alt: "Campus academic highlight", label: "Academic Spirit" },
    { src: "/images/Gallery/workstation-quotes.JPG", alt: "Workstation area with quotes", label: "Workstations" },
    { src: "/images/Gallery/wrokstation.JPG", alt: "Student workstation space", label: "Study Stations" },
    { src: "/images/freshers-day.jpg", alt: "Students at Freshers Day celebration", label: "Freshers Day" },
    { src: "/images/community-programs.jpg", alt: "Community outreach and service", label: "Community Programs" },
  ] satisfies CampusLifeGalleryItem[],
};

export const sbiolHomeContent = {
  eyebrow: "Sree Balaji Institute of Online Learning",
  brand: "SBIOL",
  title: "Earn a UGC-recognized degree without pausing your career",
  description:
    "Flexible online MBA, B.Com and BBA programmes from BIHER - delivered through SBIST Chromepet with 24/7 LMS access and AI-proctored exams.",
  image: "/images/workstation-quotes.JPG",
  imageAlt: "Online learning workstation at SBIST",
  motto: "Aim · Aspire · Inspire",
  programs: [
    {
      title: "Online MBA",
      detail: "2 Years · Postgraduate",
      description: "Strategic leadership with specialised electives for working professionals.",
      href: "/sbiol#courses",
    },
    {
      title: "B.Com",
      detail: "3 Years · Undergraduate",
      description: "Accounting, taxation and information systems - fully online.",
      href: "/sbiol#courses",
    },
    {
      title: "BBA",
      detail: "3 Years · Undergraduate",
      description: "Finance, accounts and business skills for corporate careers.",
      href: "/sbiol#courses",
    },
  ],
  stats: [
    { value: "40+", label: "Years of BIHER trust" },
    { value: "100K+", label: "Alumni network" },
    { value: "24/7", label: "LMS access" },
  ],
  primaryCta: { label: "Explore SBIOL", href: "/sbiol" },
  secondaryCta: { label: "Download Brochure", href: "/docs/SBIOL%20BROUCHER.pdf" },
};

