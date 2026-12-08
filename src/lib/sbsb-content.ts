export type StudentClubIcon =
  | "sports"
  | "dance"
  | "music"
  | "literature"
  | "gaming"
  | "creative"
  | "festival"
  | "women"
  | "movies"
  | "fashion"
  | "defense"
  | "social"
  | "finearts"
  | "photography"
  | "coding"
  | "robotics"
  | "ai"
  | "entrepreneurship"
  | "research"
  | "debate"
  | "media";

export type StudentClub = {
  id: string;
  name: string;
  description: string;
  icon: StudentClubIcon;
  category?: string;
};

export type SbsbOfficeBearer = {
  role: string;
  name: string;
  detail: string;
};

export const sbsbPageContent = {
  header: {
    title: "SBSB",
    description: "Sree Balaji Students Board - an organised, accountable student voice in campus life.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "SBSB", href: "/sbsb" },
    ],
    backgroundImage: "/images/cultural-fest.jpg",
  },
  charterHref: "/docs/SBSB%20ECO%20System.pdf",
  eyebrow: "Sree Balaji Students Board",
  brand: "SBSB",
  tagline: "Integrity. Inclusiveness. Initiative. Collaboration. Service.",
  title: "Official Charter & Framework",
  description:
    "The SBSB Charter is the founding document of the student board. It explains why the board exists, who it represents, how it makes decisions and what members can expect from one another. It is the reference point whenever a question arises about roles, responsibilities or fairness. SBSB gives students an organised, accountable voice in campus life - connecting the student community with faculty and management, supporting student-led activities and ensuring that opportunities beyond the classroom are open to everyone.",
  charterProvisions: {
    eyebrow: "Key Provisions",
    title: "What the charter covers",
    items: [
      {
        title: "Membership",
        detail:
          "Every enrolled student of SBIST is a member of the student body and may take part in board activities, stand for office and vote, subject to the eligibility conditions set out in the charter.",
      },
      {
        title: "Structure",
        detail:
          "The board works through an elected or selected leadership team, supported by committees, clubs and forums, each with a defined scope.",
      },
      {
        title: "Selection of office bearers",
        detail:
          "Positions are filled through a transparent process, announced in advance, with clear eligibility criteria and a fair method of voting or selection.",
      },
      {
        title: "Decision making",
        detail:
          "Major decisions are taken in board meetings, recorded in minutes and shared with members. Faculty mentors advise but do not replace student judgement.",
      },
      {
        title: "Code of conduct",
        detail:
          "All members are expected to act with honesty, respect and inclusiveness, and to follow institutional rules and the law.",
      },
      {
        title: "Finance",
        detail: "Funds are used only for approved activities, with budgets planned in advance and expenses documented.",
      },
      {
        title: "Accountability and amendments",
        detail:
          "Office bearers report their work at regular intervals. The charter may be revised through a defined process involving the board, the student body and the institution.",
      },
    ],
  },
  vision: {
    title: "Vision",
    text: "To institutionalize a culture of quality that promotes continuous improvement in teaching-learning, research, innovation, governance, and student support systems, thereby achieving academic excellence and institutional distinction.",
  },
  mission: {
    title: "Mission",
    items: [
      "To develop a structured system for conscious, consistent, and catalytic improvement in academic and administrative performance.",
      "To internalize quality culture aligned with AICTE and NAAC standards.",
      "To promote Outcome-Based Education (OBE) and learner-centric methodologies.",
      "To enhance research productivity and innovation ecosystem.",
      "To ensure transparency, accountability, and participatory governance.",
    ],
  },
  guidingValues: ["Integrity", "Inclusiveness", "Initiative", "Collaboration", "Service"],
  pillars: {
    eyebrow: "Nine Core Areas",
    title: "Focus areas of the board",
    description:
      "SBSB organises its work around nine focus areas. Together they cover the academic, creative, physical, social and professional sides of student life.",
    items: [
      {
        title: "Academic Enrichment",
        detail:
          "Study circles, peer mentoring, guest lectures and subject-based competitions that deepen classroom learning.",
      },
      {
        title: "Research & Innovation",
        detail: "Support for project ideas, paper presentations, hackathons and prototype building.",
      },
      {
        title: "Arts & Culture",
        detail: "Music, dance, drama, literary activities and celebration of regional and national heritage.",
      },
      {
        title: "Sports & Wellness",
        detail: "Team and individual sports, fitness drives and awareness of physical and mental well-being.",
      },
      {
        title: "Technology & Digital Skills",
        detail: "Coding, design, media and emerging technology workshops open to all departments.",
      },
      {
        title: "Community Service",
        detail: "Outreach programmes, volunteering, blood donation drives and social responsibility campaigns.",
      },
      {
        title: "Career & Entrepreneurship",
        detail: "Interview preparation, industry interaction, start-up thinking and soft-skill training.",
      },
      {
        title: "Environment & Sustainability",
        detail: "Campus greening, waste reduction, energy awareness and environmental education.",
      },
      {
        title: "Student Welfare & Voice",
        detail: "Grievance channels, feedback forums, inclusion initiatives and support for students in need.",
      },
    ],
  },
  leadership: {
    eyebrow: "Governance and Committees",
    title: "Leadership Team",
    description:
      "SBSB is led by students and guided by faculty. The leadership team sets direction, coordinates the clubs and forums, and answers to the student body and the institution.",
    structure: [
      {
        title: "Faculty Advisory Panel",
        detail: "Senior faculty who offer guidance, approve major programmes and ensure alignment with institutional policy.",
      },
      {
        title: "Executive Council",
        detail: "The elected or selected student office bearers who run the board day to day.",
      },
      {
        title: "Core Committees",
        detail: "Working groups for specific functions such as events, finance, communications and discipline.",
      },
      {
        title: "Club and Forum Coordinators",
        detail: "Student leaders who manage individual clubs and report to the Executive Council.",
      },
    ],
    officeBearers: [
      { role: "President", name: "Sanjay K Nair", detail: "BTech, 2nd Year" },
      { role: "Vice President", name: "Anushree A", detail: "BTech, 1st Year" },
      { role: "General Secretary", name: "Harish G", detail: "BTech, 2nd Year" },
      { role: "Treasurer", name: "Jayanthan K M G", detail: "BCA, 1st Year" },
      { role: "Events Head", name: "Vijayalakshmi", detail: "BTech, 1st Year" },
      { role: "Communications Head", name: "Shiny A", detail: "BTech, 2nd Year" },
      { role: "Faculty Coordinator", name: "Mrs. Pounrani N", detail: "Department of Mathematics" },
    ] satisfies SbsbOfficeBearer[],
    committees: [
      "Events and Programming Committee",
      "Finance and Resources Committee",
      "Media and Communications Committee",
      "Student Welfare and Discipline Committee",
      "Outreach and Community Committee",
    ],
  },
  clubGroups: {
    eyebrow: "Clubs & Forums",
    title: "Cultural, technical and student life",
    description:
      "Clubs and forums are where SBSB's ideas turn into everyday activity. They give students a place to practise a skill, meet people who share an interest and take on responsibility in a supportive setting.",
    difference: {
      clubs:
        "Clubs are interest-based groups with regular meetings and activities, such as music, coding or photography.",
      forums:
        "Forums are open discussion platforms around a theme, such as entrepreneurship, women in leadership or social issues, where ideas are debated and acted upon.",
    },
    gains: [
      "Hands-on experience beyond the syllabus",
      "Leadership and event-management opportunities",
      "Friendships across departments and years",
      "Recognition through showcases, competitions and certificates",
    ],
    items: [
      {
        title: "Cultural",
        items: ["Music", "Dance", "Drama", "Literary", "Fine arts"],
      },
      {
        title: "Technical",
        items: ["Programming", "Robotics", "Electronics", "Design", "Innovation"],
      },
      {
        title: "Student Life",
        items: ["Sports", "Wellness", "Service", "Environment", "Community"],
      },
    ],
  },
  events: {
    eyebrow: "Signature Events",
    title: "Fest, sports meet and more",
    description:
      "Signature events are the highlights of the SBSB calendar. Planned and run by students, they bring the whole campus together and showcase the talent and teamwork behind the board.",
    items: [
      {
        title: "SBSB Fest",
        detail:
          "A multi-day celebration of culture, technology and creativity with competitions, performances, workshops and guest appearances.",
        image: "/images/cultural-fest.jpg",
      },
      {
        title: "Annual Sports Meet",
        detail:
          "Inter-department track, field and team competitions that promote fitness, discipline and healthy rivalry.",
        image: "/images/campus-sports.jpg",
      },
      {
        title: "Technical Symposium / Hackathon",
        detail: "A platform for project exhibitions, coding contests and talks from industry experts.",
        image: "/images/entrepreneur-summit.jpg",
      },
      {
        title: "Cultural Day / Heritage Day",
        detail: "A showcase of regional traditions through music, dance, costume and food.",
        image: "/images/annual-cultural-fest.jpg",
      },
      {
        title: "Community Outreach Drive",
        detail:
          "A service-focused event where students work with local communities on health, education or environmental causes.",
        image: "/images/community-programs.jpg",
      },
      {
        title: "Freshers' Welcome",
        detail: "A friendly introduction to campus life for new students.",
        image: "/images/freshers-day.jpg",
      },
    ],
  },
  image: "/images/freshers-day.jpg",
  imageAlt: "SBIST students celebrating campus life",
  clubs: {
    eyebrow: "Explore Our Clubs",
    title: "Find a club to join",
    subtitle:
      "Looking for a place to belong? Browse the clubs below, see what each one does and join the one that matches your interests. You can be part of more than one. No prior experience is needed - enthusiasm is enough.",
    howToJoin: [
      "Choose a club that interests you from this page.",
      "Fill in the joining form or meet the club coordinator.",
      "Attend the orientation session and start taking part.",
    ],
    items: [
      {
        id: "music",
        name: "Music Club",
        description: "Practise, perform and collaborate at college events.",
        icon: "music",
        category: "Cultural",
      },
      {
        id: "dance",
        name: "Dance Club",
        description: "Learn classical, folk and contemporary styles.",
        icon: "dance",
        category: "Cultural",
      },
      {
        id: "literary",
        name: "Literary Club",
        description: "Debate, write, quiz and host open-mic sessions.",
        icon: "literature",
        category: "Cultural",
      },
      {
        id: "coding",
        name: "Coding Club",
        description: "Build projects, join hackathons and learn new languages.",
        icon: "coding",
        category: "Technical",
      },
      {
        id: "robotics",
        name: "Robotics / Electronics Club",
        description: "Design and test working models and circuits.",
        icon: "robotics",
        category: "Technical",
      },
      {
        id: "photography-media",
        name: "Photography & Media Club",
        description: "Capture and edit stories for campus events and social media.",
        icon: "photography",
        category: "Cultural / Technical",
      },
      {
        id: "sports",
        name: "Sports Club",
        description: "Train with teams and represent the college.",
        icon: "sports",
        category: "Student life",
      },
      {
        id: "social-service",
        name: "Social Service Club",
        description: "Volunteer for outreach and awareness drives.",
        icon: "social",
        category: "Student life",
      },
      {
        id: "eco",
        name: "Eco Club",
        description: "Run green-campus and sustainability initiatives.",
        icon: "festival",
        category: "Student life",
      },
    ] satisfies StudentClub[],
  },
  cta: {
    title: "Join the SBSB community",
    description:
      "Explore student clubs, get involved in signature events, or download the official SBSB charter.",
    primaryLabel: "Explore Student Clubs",
    primaryHref: "/sbsb#clubs",
    secondaryLabel: "Download Charter PDF",
    secondaryHref: "/docs/SBSB%20ECO%20System.pdf",
    image: "/images/annual-cultural-fest.jpg",
  },
};
