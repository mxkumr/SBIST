import type { GalleryImage } from "@/components/blocks/Gallery";
import type { NavIconName } from "@/lib/navigation";
import { stockImages } from "@/lib/home-content";

export type PageStatItem = {
  label: string;
  icon: NavIconName;
  value?: number;
  suffix?: string;
  headline?: string;
};

export type HighlightStatItem = {
  label: string;
  value?: number;
  suffix?: string;
  headline?: string;
};

export const aboutPageContent = {
  header: {
    title: "About SBIST",
    description:
      "At Sree Balaji Institute of Science and Technology, we combine strong academic foundations with practical learning to help students build meaningful careers in engineering, management and technology.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "About SBIST", href: "/about" },
    ],
    backgroundImage: stockImages.campus,
  },
  sidebar: {
    title: "About SBIST",
    links: [
      { label: "About SBIST", href: "/about#about-sbist", icon: "about" as NavIconName },
      { label: "Vision & Mission", href: "/about#vision-mission", icon: "mission" as NavIconName },
      { label: "Chairman’s Message", href: "/about#chairman-message", icon: "founder" as NavIconName },
      { label: "Dean’s Message", href: "/about#dean-message", icon: "faculty" as NavIconName },
      {
        label: "Approval",
        href: "/about#approvals",
        icon: "requirements" as NavIconName,
        children: [
          { label: "AICTE", href: "/about/approvals/aicte", icon: "requirements" as NavIconName },
          { label: "BIHER", href: "/about/approvals/biher", icon: "programs" as NavIconName },
        ],
      },
    ],
    image: stockImages.students,
  },
  deanMessage: {
    eyebrow: "Dean’s Message",
    title: "Message from the Dean",
    role: "Dean, Sree Balaji Institute of Science and Technology",
    paragraphs: [
      "It is my pleasure to welcome you to Sree Balaji Institute of Science and Technology (SBIST). We are committed to providing quality education through continuous improvement in teaching, learning, research, and innovation. Our well-trained and experienced faculty members, supported by well-equipped laboratories, promote academic excellence and practical learning. Through learner-centric approaches and Outcome-Based Education (OBE), we encourage creativity, innovation, and skill development. We strive to uphold transparency, accountability, and integrity while preparing students to meet professional challenges and contribute meaningfully to society. I wish all our students success in their academic and professional journeys.",
    ],
  },
  approvals: {
    eyebrow: "Approvals & Affiliation",
    title: "Recognised for Quality Education",
    description:
      "SBIST operates with the statutory approvals and university affiliation that safeguard academic standards for our students.",
    items: [
      {
        id: "approval-aicte",
        title: "AICTE Approval",
        subtitle: "All India Council for Technical Education",
        body: "Sree Balaji Institute of Science and Technology is approved by the All India Council for Technical Education (AICTE), New Delhi, for its technical and professional programmes.",
        href: "/about/approvals/aicte",
        ctaLabel: "View EOA & LOA Reports",
      },
      {
        id: "approval-biher",
        title: "BIHER Affiliation",
        subtitle: "Bharath Institute of Higher Education and Research",
        body: "SBIST is a constituent institution of Bharath Institute of Higher Education and Research (BIHER), declared as a Deemed to be University under Section 3 of the UGC Act, 1956, Chennai.",
        href: "/about/approvals/biher",
        ctaLabel: "View BIHER Approval",
      },
    ],
  },
  main: {
    eyebrow: "About SBIST",
    title: "About Sree Balaji Institute of Science and Technology",
    paragraphs: [
      "At SBIST, education goes beyond textbooks and classrooms. We believe in empowering students to explore their passions, challenge conventions and discover their potential through meaningful experiences. Our distinguished faculty members are leaders in their respective fields, dedicated to delivering world-class education that integrates theory with practical application.",
      "With cutting-edge facilities, modern laboratories and a vibrant learning environment, we ensure that every student has the tools and support to excel academically and personally.",
    ],
    quote: {
      text: "Our diverse community welcomes students from across the region, fostering cultural exchange and mutual understanding. Through industry collaborations, research initiatives and innovation hubs, we provide opportunities for students to engage with real-world challenges and contribute to sustainable solutions.",
    },
    closingParagraph:
      "At the heart of SBIST lies a commitment to excellence and inclusivity - helping students gain the skills, confidence and perspective to lead in an ever-changing world.",
    images: {
      primary: "/images/computer-lab.JPG",
      secondary: "/images/entrepreneur-summit.jpg",
    },
  },
  stats: [
    { headline: "Excellence", label: "Academic quality", icon: "campus" as NavIconName },
    { headline: "Innovation", label: "Modern learning", icon: "faculty" as NavIconName },
    { headline: "Growth", label: "Career development", icon: "research" as NavIconName },
  ] as PageStatItem[],
  vision: {
    title: "Our Vision",
    description:
      "To institutionalize a culture of quality that promotes continuous improvement in teaching-learning, research, innovation, governance, and student support systems, thereby achieving academic excellence and institutional distinction.",
    image: "/images/Dr-Nisha.jpg",
    imageAlt: "DR. J. Srinisha Elamaran, Founder & Chairman of SBIST",
    founderName: "DR. J. Srinisha Elamaran",
    founderRole: "Founder & Chairman",
    pillars: [
      {
        title: "Affordability",
        description:
          "SBIST provides transparent, competitive tuition fees and flexible payment options for deserving students.",
        icon: "tuition" as NavIconName,
      },
      {
        title: "Academics",
        description:
          "World-class programs with expert faculty guidance across engineering, management and computer applications.",
        icon: "programs" as NavIconName,
      },
      {
        title: "Campus Life",
        description:
          "Vibrant campus activities, cultural events, sports and clubs that go beyond the classroom.",
        icon: "campus" as NavIconName,
      },
    ],
  },
  mission: {
    title: "Our Mission",
    items: [
      "To develop a structured system for conscious, consistent, and catalytic improvement in academic and administrative performance.",
      "To internalize quality culture aligned with AICTE and NAAC standards.",
      "To promote Outcome-Based Education (OBE) and learner-centric methodologies.",
      "To enhance research productivity and innovation ecosystem.",
      "To ensure transparency, accountability, and participatory governance.",
    ],
    pillars: [
      {
        title: "Quality Education",
        description:
          "Rigorous programs taught by qualified faculty, combining theory with hands-on practice across every discipline.",
        icon: "programs" as NavIconName,
      },
      {
        title: "Student Mentorship",
        description:
          "Personal guidance and support that help students grow in confidence, competence and character.",
        icon: "faculty" as NavIconName,
      },
      {
        title: "Industry Readiness",
        description:
          "Labs, projects and real-world exposure that prepare graduates for careers and lifelong learning.",
        icon: "research" as NavIconName,
      },
    ],
  },
  campusTour: {
    title: "Our Campus Tour",
    description:
      "Explore our Chromepet campus - from modern lecture halls and engineering laboratories to the central library and sports grounds. See where SBIST students learn, research and grow.",
    videoHref: "/campus-life",
    image: "/images/interior3.JPG",
  },
  testimonials: {
    title: "Professional Opinions",
    description:
      "Leaders and professionals share why they value Sree Balaji Institute of Science and Technology as a strong choice for students.",
    items: [
      {
        rating: 5.0,
        quote:
          "I strongly recommend Sree Balaji Institute of Science and Technology for students who want quality education with discipline and purpose. It is a college I trust for student growth.",
        name: "Mr. Arjun Desai",
        role: "Industry Mentor, Chennai",
        image: "/images/logo-original.png",
      },
      {
        rating: 5.0,
        quote:
          "SBIST stands out for its practical approach to learning. I would confidently suggest Balaji college to students and parents looking for a focused engineering education.",
        name: "Dr. Meera Srinivasan",
        role: "Academic Advisor",
        image: "/images/logo-original.png",
      },
      {
        rating: 5.0,
        quote:
          "The institute emphasizes strong fundamentals, modern labs and student responsibility. That is why I prefer Sree Balaji college when guiding young learners.",
        name: "Mr. Karthik Rajan",
        role: "Industry Mentor",
        image: "/images/logo-original.png",
      },
      {
        rating: 5.0,
        quote:
          "Sree Balaji Institute of Science and Technology is building students with both skill and character. It is an institution I respect and recommend for aspiring engineers.",
        name: "Ms. Anitha Devi",
        role: "HR & Talent Development",
        image: "/images/logo-original.png",
      },
    ],
  },
  gallery: {
    title: "Discover Campus Life",
    subtitle: "Gallery",
    images: [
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
        src: "/images/entrepreneur-summit.jpg",
        alt: "Entrepreneur Summit",
        caption: "Ideate, innovate & inspire",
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
    ] satisfies GalleryImage[],
    ctaHref: "/campus-life",
  },
};
