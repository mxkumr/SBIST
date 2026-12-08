import type { NavIconName } from "@/lib/navigation";

export type DepartmentFaculty = {
  name: string;
  role: string;
  focus: string;
};

export type OutcomeItem = {
  code: string;
  title: string;
  description: string;
};

export type DepartmentPageContent = {
  slug: string;
  name: string;
  shortName: string;
  degree: string;
  category: "engineering" | "science" | "humanities" | "management" | "applications";
  icon: NavIconName;
  image: string;
  headerDescription: string;
  tagline?: string;
  overview: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    highlights: string[];
  };
  vision: {
    title: string;
    text: string;
  };
  mission: {
    title: string;
    text?: string;
    points?: string[];
  };
  outcomes: {
    intro?: string;
    peos: Array<string | OutcomeItem>;
    pos: Array<string | OutcomeItem>;
    psos: Array<string | OutcomeItem>;
  };
  academicFocus?: {
    eyebrow: string;
    title: string;
    items: { title: string; description: string; icon: string }[];
  };
  laboratories?: {
    eyebrow: string;
    title: string;
    description: string;
    spaces: { title: string; description?: string; image?: string }[];
  };
  campusSpaces?: {
    eyebrow: string;
    title: string;
    description: string;
    spaces: { title: string; description?: string; image: string }[];
  };
  faculties: DepartmentFaculty[];
  facultyNote?: string;
  activities: { title: string; description: string }[];
  activitiesEyebrow?: string;
  activitiesTitle?: string;
  achievements?: { title: string; detail: string }[];
  eLearning?: {
    title: string;
    description: string;
    resources: { label: string; detail: string }[];
  };
  gallery: { src: string; alt: string; label: string }[];
  galleryEyebrow?: string;
  galleryTitle?: string;
  sectionNav?: { label: string; href: string; icon: NavIconName }[];
};

const cseStyleSectionNav = [
  { label: "About Department", href: "#overview", icon: "about" as NavIconName },
  { label: "Vision & Mission", href: "#vision-mission", icon: "mission" as NavIconName },
  { label: "PO / PEO / PSO", href: "#outcomes", icon: "programs" as NavIconName },
  { label: "Academics", href: "#academics", icon: "library" as NavIconName },
  { label: "Laboratories", href: "#laboratories", icon: "cse" as NavIconName },
  { label: "Our Campus", href: "#gallery", icon: "gallery" as NavIconName },
  { label: "Student Development", href: "#activities", icon: "events" as NavIconName },
  { label: "Faculty", href: "#faculties", icon: "faculty" as NavIconName },
];

const sectionNav = cseStyleSectionNav;

export const departmentSectionNav = sectionNav;

export function getDepartmentSectionNav(department: DepartmentPageContent) {
  if (department.sectionNav) return department.sectionNav;

  return sectionNav.filter((link) => {
    if (link.href === "#academics") return Boolean(department.academicFocus);
    if (link.href === "#laboratories") return Boolean(department.laboratories);
    if (link.href === "#campus") return Boolean(department.campusSpaces);
    if (link.href === "#faculties") {
      return Boolean(department.facultyNote) || department.faculties.length > 0;
    }
    if (link.href === "#achievements") return Boolean(department.achievements?.length);
    if (link.href === "#e-learning") return Boolean(department.eLearning);
    return true;
  });
}

function structuredOutcomes(
  subject: string,
  psoTitles: [string, string],
  psoDescriptions: [string, string],
) {
  return {
    intro: `The Department of ${subject} aims to develop graduates with sound domain knowledge, practical abilities, professional values and the capacity to respond to evolving technologies.`,
    pos: [
      {
        code: "PO1",
        title: "Engineering Knowledge",
        description: `Apply knowledge of mathematics, science and ${subject.toLowerCase()} fundamentals to solve domain problems.`,
      },
      {
        code: "PO2",
        title: "Problem Analysis",
        description:
          "Identify, analyse and formulate problems, and develop logical solutions using appropriate methods and tools.",
      },
      {
        code: "PO3",
        title: "Design and Development",
        description:
          "Design and evaluate solutions that meet specified requirements while considering quality, safety and societal needs.",
      },
      {
        code: "PO4",
        title: "Modern Tool Usage",
        description:
          "Select and use modern tools, platforms and techniques to develop, test and improve practical solutions.",
      },
      {
        code: "PO5",
        title: "Ethics and Lifelong Learning",
        description:
          "Demonstrate ethical responsibility, effective communication, teamwork and a commitment to continuous professional development.",
      },
    ] satisfies OutcomeItem[],
    peos: [
      {
        code: "PEO1",
        title: "Professional Competence",
        description: `Graduates will establish successful careers by applying strong technical knowledge and problem-solving abilities in ${subject}.`,
      },
      {
        code: "PEO2",
        title: "Innovation and Career Growth",
        description:
          "Graduates will pursue higher studies, research, entrepreneurship and professional growth by adapting to emerging developments.",
      },
      {
        code: "PEO3",
        title: "Ethics and Social Responsibility",
        description:
          "Graduates will contribute to society as responsible professionals through ethical practice, collaboration and lifelong learning.",
      },
    ] satisfies OutcomeItem[],
    psos: [
      { code: "PSO1", title: psoTitles[0], description: psoDescriptions[0] },
      { code: "PSO2", title: psoTitles[1], description: psoDescriptions[1] },
    ] satisfies OutcomeItem[],
  };
}

const studentDevelopmentDefaults = [
  {
    title: "Technical Activities",
    description: "Participate in seminars, workshops, quizzes and knowledge-sharing sessions.",
  },
  {
    title: "Project-Based Learning",
    description: "Apply classroom knowledge through assignments, mini-projects and demonstrations.",
  },
  {
    title: "Hands-on Practice",
    description: "Strengthen skills through laboratory work, practice sessions and guided exercises.",
  },
  {
    title: "Academic Mentoring",
    description: "Receive guidance to strengthen learning habits, confidence and professional skills.",
  },
];

type DeptSeed = {
  slug: string;
  name: string;
  shortName: string;
  degree: string;
  category: DepartmentPageContent["category"];
  icon: NavIconName;
  image: string;
  headerDescription: string;
  tagline: string;
  overviewTitle: string;
  overview: string[];
  vision: string;
  missionPoints: string[];
  academicFocus: { title: string; description: string; icon: string }[];
  labTitle: string;
  labDescription: string;
  labSpaces: { title: string; description: string; image: string }[];
  psoTitles: [string, string];
  psoDescriptions: [string, string];
  activities?: { title: string; description: string }[];
  gallery?: DepartmentPageContent["gallery"];
};

function buildDepartment(seed: DeptSeed): DepartmentPageContent {
  return {
    slug: seed.slug,
    name: seed.name,
    shortName: seed.shortName,
    degree: seed.degree,
    category: seed.category,
    icon: seed.icon,
    image: seed.image,
    headerDescription: seed.headerDescription,
    tagline: seed.tagline,
    overview: {
      eyebrow: "About the Department",
      title: seed.overviewTitle,
      paragraphs: seed.overview,
      highlights: [],
    },
    vision: { title: "Vision", text: seed.vision },
    mission: { title: "Mission", points: seed.missionPoints },
    outcomes: structuredOutcomes(seed.name, seed.psoTitles, seed.psoDescriptions),
    academicFocus: {
      eyebrow: "Academic Focus",
      title: `Strong Foundations in ${seed.name}`,
      items: seed.academicFocus,
    },
    laboratories: {
      eyebrow: "Practical Learning",
      title: seed.labTitle,
      description: seed.labDescription,
      spaces: seed.labSpaces,
    },
    faculties: [],
    facultyNote:
      "Faculty members guide students through classroom instruction, practical learning and academic mentoring. Approved faculty names, designations, qualifications, photographs and areas of expertise will be listed in this section.",
    activitiesEyebrow: "Student Development",
    activitiesTitle: "Learning Beyond the Classroom",
    activities: seed.activities ?? studentDevelopmentDefaults,
    galleryEyebrow: "Our Campus",
    galleryTitle: "Our Campus",
    gallery: seed.gallery ?? [
      { src: seed.labSpaces[0]?.image ?? seed.image, alt: seed.labSpaces[0]?.title ?? seed.name, label: seed.labSpaces[0]?.title ?? "Laboratory" },
      { src: "/images/Gallery/Classroom3.JPG", alt: "Smart classroom", label: "Smart Classroom" },
      { src: "/images/Gallery/Classroom.JPG", alt: "Lecture hall", label: "Lecture Hall" },
      { src: "/images/main-building-front.JPG", alt: "Campus building", label: "Campus Building" },
    ],
    sectionNav: cseStyleSectionNav,
  };
}

const computerScienceDepartment: DepartmentPageContent = {
  slug: "computer-science",
  name: "Computer Science",
  shortName: "CSE",
  degree: "B.Tech Computer Science",
  category: "engineering",
  icon: "cse",
  image: "/images/computer-lab.JPG",
  headerDescription:
    "Building strong foundations in computing, inspiring curiosity and preparing students to meet tomorrow's technological challenges.",
  tagline: "Think Beyond. Innovate Today. Shape Tomorrow.",
  overview: {
    eyebrow: "About the Department",
    title: "Learn. Practise. Grow.",
    paragraphs: [
      "The Department of Computer Science at Sree Balaji Institute of Science and Technology is committed to providing quality technical education and nurturing capable, creative and responsible computing professionals. The department emphasises programming fundamentals, computational thinking, logical reasoning and problem-solving. Through classroom teaching, practical laboratory sessions, academic mentoring and technical activities, students are encouraged to understand computing concepts and apply their knowledge to meaningful problems.",
    ],
    highlights: [],
  },
  vision: {
    title: "Vision",
    text: "To develop competent, innovative, and ethical computer science professionals through quality education, continuous learning, research, and technological innovation, thereby achieving academic excellence and contributing to societal and technological advancement.",
  },
  mission: {
    title: "Mission",
    points: [
      "To provide quality education in computer science through effective teaching-learning practices, Outcome-Based Education (OBE), and learner-centric methodologies.",
      "To develop strong foundations in programming, computational thinking, problem-solving, and emerging technologies.",
      "To promote research, innovation, and practical skills through projects, internships, workshops, and industry collaborations.",
      "To equip students with professional competencies, entrepreneurial skills, ethical values, and lifelong learning abilities to meet evolving industry requirements.",
      "To foster a culture of continuous improvement, transparency, teamwork, and academic excellence in teaching, learning, research, and departmental activities.",
    ],
  },
  outcomes: {
    intro:
      "The Department of Computer Science aims to develop graduates with sound computing knowledge, practical abilities, professional values and the capacity to respond to evolving technologies.",
    pos: [
      {
        code: "PO1",
        title: "Computing Knowledge",
        description:
          "Apply knowledge of mathematics, computing fundamentals and computer science principles to solve problems in computing and related domains.",
      },
      {
        code: "PO2",
        title: "Problem Analysis",
        description:
          "Identify, analyse and formulate computational problems, and develop logical and systematic solutions using appropriate computing methods.",
      },
      {
        code: "PO3",
        title: "Design and Development",
        description:
          "Design, implement and evaluate software-based solutions that meet specified requirements while considering usability, quality and societal needs.",
      },
      {
        code: "PO4",
        title: "Tools and Technologies",
        description:
          "Select and use appropriate programming languages, software tools, platforms and modern technologies to develop and test computing solutions.",
      },
      {
        code: "PO5",
        title: "Professional Ethics and Lifelong Learning",
        description:
          "Demonstrate ethical responsibility, effective communication, teamwork and a commitment to continuous learning and professional development.",
      },
    ],
    peos: [
      {
        code: "PEO1",
        title: "Professional Competence",
        description:
          "Graduates will establish successful careers in computer science and information technology by applying strong technical knowledge, programming skills and problem-solving abilities.",
      },
      {
        code: "PEO2",
        title: "Innovation and Career Growth",
        description:
          "Graduates will pursue higher studies, research, entrepreneurship and professional growth by adapting to emerging technologies and industry developments.",
      },
      {
        code: "PEO3",
        title: "Ethics and Social Responsibility",
        description:
          "Graduates will contribute to society as responsible professionals through ethical practices, effective collaboration, communication and lifelong learning.",
      },
    ],
    psos: [
      {
        code: "PSO1",
        title: "Artificial Intelligence and Intelligent Applications",
        description:
          "Apply artificial intelligence, machine learning and data-driven techniques to analyse real-world problems and design intelligent computing solutions responsibly.",
      },
      {
        code: "PSO2",
        title: "Software Development and Computing Systems",
        description:
          "Apply programming, data structures, databases, software engineering and computer system concepts to develop, implement and maintain reliable computing applications.",
      },
    ],
  },
  academicFocus: {
    eyebrow: "Academic Focus",
    title: "Strong Foundations in Computer Science",
    items: [
      {
        title: "Programming & Problem Solving",
        description: "Develop logical thinking and programming proficiency through structured practice.",
        icon: "programming",
      },
      {
        title: "Data Structures & Algorithms",
        description: "Understand efficient ways to organise data and solve computational problems.",
        icon: "algorithms",
      },
      {
        title: "Computer Systems",
        description: "Explore computer organisation, operating systems and computer networks.",
        icon: "systems",
      },
      {
        title: "Databases",
        description: "Learn data organisation, database concepts and information management.",
        icon: "databases",
      },
      {
        title: "Artificial Intelligence & Machine Learning",
        description: "Explore intelligent systems, learning algorithms and data-driven methods.",
        icon: "ai",
      },
      {
        title: "Data Science & Cybersecurity",
        description: "Discover data analysis, information protection and digital safety concepts.",
        icon: "security",
      },
      {
        title: "Computer Architecture & Parallel Computing",
        description: "Understand processor organisation, performance and parallel execution.",
        icon: "architecture",
      },
      {
        title: "Computer Vision & Language Processing",
        description: "Explore how computers interpret images and process human language.",
        icon: "vision",
      },
    ],
  },
  laboratories: {
    eyebrow: "Practical Learning",
    title: "Computer Laboratories & Learning Spaces",
    description:
      "Practical sessions help students connect classroom concepts with hands-on experience across dedicated computing laboratories and learning spaces.",
    spaces: [
      {
        title: "Computer Laboratory",
        description: "Hands-on programming and systems practice.",
        image: "/images/computer-lab.JPG",
      },
      {
        title: "Computing Workstations",
        description: "Individual workstations for coursework and projects.",
        image: "/images/computer.jpg",
      },
      {
        title: "Computer-Based Learning",
        description: "Guided practice sessions supported by faculty mentoring.",
        image: "/images/computer2.JPG",
      },
      {
        title: "Laboratory Learning Space",
        description: "Collaborative spaces for lab work and demonstrations.",
        image: "/images/Gallery/computer-lab2.JPG",
      },
    ],
  },
  faculties: [],
  facultyNote:
    "Faculty members guide students through classroom instruction, practical learning and academic mentoring. Approved faculty names, designations, qualifications, photographs and areas of expertise will be listed in this section.",
  activitiesEyebrow: "Student Development",
  activitiesTitle: "Learning Beyond the Classroom",
  activities: [
    {
      title: "Coding Practice",
      description: "Build confidence through programming exercises and problem-solving challenges.",
    },
    {
      title: "Technical Activities",
      description: "Participate in seminars, workshops, quizzes and knowledge-sharing sessions.",
    },
    {
      title: "Project-Based Learning",
      description: "Apply classroom knowledge through assignments, mini-projects and demonstrations.",
    },
    {
      title: "Academic Mentoring",
      description: "Receive guidance to strengthen learning habits, confidence and professional skills.",
    },
  ],
  galleryEyebrow: "Our Campus",
  galleryTitle: "Our Campus",
  gallery: [
    { src: "/images/main-academic-block.jpg", alt: "SBIST main academic block", label: "Main Academic Block" },
    { src: "/images/Gallery/Classroom3.JPG", alt: "Smart classroom", label: "Smart Classroom" },
    { src: "/images/Gallery/Classroom.JPG", alt: "Modern lecture classroom", label: "Lecture Hall" },
    { src: "/images/main-building-front.JPG", alt: "Campus building", label: "Campus Building" },
  ],
  sectionNav: cseStyleSectionNav,
};

export const departmentPages: DepartmentPageContent[] = [
  computerScienceDepartment,
  ...buildRestDepartments(),
];

function buildRestDepartments(): DepartmentPageContent[] {
  return [
    buildDepartment({
      slug: "electronics-and-communication-engineering",
      name: "Electronics and Communication Engineering",
      shortName: "ECE",
      degree: "B.Tech Electronics and Communication Engineering",
      category: "engineering",
      icon: "ece",
      image: "/images/lab2.JPG",
      headerDescription:
        "Building strong foundations in electronics and communication for connected systems and emerging technologies.",
      tagline: "Design. Connect. Communicate.",
      overviewTitle: "Learn. Practise. Innovate.",
      overview: [
        "The Department of Electronics and Communication Engineering at Sree Balaji Institute of Science and Technology focuses on circuits, communication systems, signal processing and embedded applications. Through classroom teaching, laboratory practice and project work, students learn to design and evaluate electronic and communication solutions for real-world needs.",
      ],
      vision:
        "To develop competent, innovative and ethical electronics and communication engineers who contribute to a connected and sustainable future.",
      missionPoints: [
        "To provide quality ECE education through effective teaching-learning practices and Outcome-Based Education.",
        "To build strong foundations in electronics, communication systems, signal processing and embedded technologies.",
        "To promote practical skills through laboratories, projects, workshops and industry exposure.",
        "To develop professional competencies, ethical values and lifelong learning abilities among students.",
        "To foster continuous improvement, teamwork and academic excellence across departmental activities.",
      ],
      academicFocus: [
        { title: "Analog & Digital Electronics", description: "Understand circuit behaviour, logic design and electronic system fundamentals.", icon: "circuits" },
        { title: "Communication Systems", description: "Explore modulation, transmission and modern communication techniques.", icon: "signals" },
        { title: "Signal Processing", description: "Analyse and process signals for communication and embedded applications.", icon: "signals" },
        { title: "Embedded Systems", description: "Design microcontroller-based solutions for real-time applications.", icon: "embedded" },
        { title: "VLSI & Electronic Design", description: "Learn design approaches used in integrated and electronic systems.", icon: "architecture" },
        { title: "Wireless & Networking Basics", description: "Build awareness of wireless links, protocols and connected devices.", icon: "networks" },
        { title: "Instrumentation Basics", description: "Work with sensors, measurements and electronic instrumentation concepts.", icon: "systems" },
        { title: "Project Development", description: "Apply ECE concepts through mini-projects and demonstrations.", icon: "workshop" },
      ],
      labTitle: "Electronics Laboratories & Learning Spaces",
      labDescription: "Practical sessions help students connect circuit theory and communication concepts with hands-on laboratory experience.",
      labSpaces: [
        { title: "Electronics Laboratory", description: "Hands-on circuit design and testing practice.", image: "/images/Gallery/electrical.jpg" },
        { title: "Communication Lab", description: "Experiments in communication systems and signal handling.", image: "/images/Gallery/electricallab.jpg" },
        { title: "Circuits Practice Space", description: "Guided practice for analog and digital electronics.", image: "/images/lab2.JPG" },
        { title: "Project Work Area", description: "Collaborative space for ECE mini-projects and demos.", image: "/images/Gallery/lab2.JPG" },
      ],
      psoTitles: ["Electronic System Design", "Communication and Embedded Applications"],
      psoDescriptions: [
        "Apply electronics principles to design, implement and evaluate reliable electronic systems and circuits.",
        "Use communication, signal processing and embedded concepts to develop practical ECE applications.",
      ],
    }),
    buildDepartment({
      slug: "information-and-communication-technology",
      name: "Information and Communication Technology",
      shortName: "ICT",
      degree: "B.Tech Information and Communication Technology",
      category: "engineering",
      icon: "ict",
      image: "/images/computer1.JPG",
      headerDescription: "Integrating computing, networking and communication technologies for modern digital infrastructure.",
      tagline: "Connect. Compute. Enable.",
      overviewTitle: "Learn. Practise. Connect.",
      overview: [
        "The Department of Information and Communication Technology at SBIST combines computing, networking and communication technologies to prepare students for digital infrastructure and information system roles. Curriculum and laboratories emphasise practical skills in networks, information systems and communication platforms.",
      ],
      vision: "To create ICT graduates who can design, manage and secure reliable information and communication systems.",
      missionPoints: [
        "To deliver quality ICT education through learner-centric and outcome-based teaching practices.",
        "To develop foundations in computing, networking, information systems and communication technologies.",
        "To strengthen practical competence through laboratories, projects and industry-oriented activities.",
        "To nurture ethical, adaptable professionals with lifelong learning abilities.",
        "To promote continuous improvement, collaboration and academic excellence in the department.",
      ],
      academicFocus: [
        { title: "Computer Networks", description: "Understand network architectures, protocols and infrastructure basics.", icon: "networks" },
        { title: "Information Systems", description: "Learn how data and processes support organisational information needs.", icon: "databases" },
        { title: "Programming Fundamentals", description: "Build coding proficiency for ICT applications and automation.", icon: "programming" },
        { title: "Communication Technologies", description: "Explore wired and wireless communication platforms used in ICT.", icon: "signals" },
        { title: "Cybersecurity Basics", description: "Develop awareness of information protection and secure practices.", icon: "security" },
        { title: "Cloud & Distributed Systems", description: "Introduce scalable computing and distributed service concepts.", icon: "systems" },
        { title: "Web & Application Platforms", description: "Create and manage application-oriented ICT solutions.", icon: "architecture" },
        { title: "ICT Projects", description: "Apply classroom learning through guided projects and demos.", icon: "workshop" },
      ],
      labTitle: "ICT Laboratories & Learning Spaces",
      labDescription: "Students practise networking, computing and communication concepts in dedicated ICT learning spaces.",
      labSpaces: [
        { title: "ICT Computing Lab", description: "Hands-on computing and application practice.", image: "/images/Gallery/computer.jpg" },
        { title: "Network Practice Lab", description: "Structured practice for networking and infrastructure skills.", image: "/images/Gallery/computer-lab2.JPG" },
        { title: "Guided Practice Lab", description: "Faculty-supported sessions for ICT coursework.", image: "/images/Gallery/computer-lab-board.JPG" },
        { title: "Active Learning Classroom", description: "Technology-enabled classroom for ICT learning.", image: "/images/Gallery/Classroom2.JPG" },
      ],
      psoTitles: ["Networked Information Systems", "Secure Digital Applications"],
      psoDescriptions: [
        "Apply networking and information system concepts to design and maintain reliable ICT infrastructure.",
        "Develop and support secure digital applications using computing and communication technologies.",
      ],
    }),
    buildDepartment({
      slug: "mechanical-engineering",
      name: "Mechanical Engineering",
      shortName: "MECH",
      degree: "B.Tech Mechanical Engineering",
      category: "engineering",
      icon: "mechanical",
      image: "/images/lab4.JPG",
      headerDescription: "Developing mechanical engineers with strong fundamentals in design, manufacturing and applied mechanics.",
      tagline: "Design. Build. Improve.",
      overviewTitle: "Learn. Practise. Engineer.",
      overview: [
        "The Department of Mechanical Engineering at SBIST focuses on design, manufacturing, thermal systems and applied mechanics. Students learn through workshops, laboratories and projects that convert engineering theory into practical capability.",
      ],
      vision: "To produce mechanical engineers with strong fundamentals, creative design ability and professional integrity.",
      missionPoints: [
        "To provide quality mechanical engineering education through effective teaching and OBE practices.",
        "To develop foundations in design, manufacturing, thermal and fluid systems.",
        "To strengthen practical competence through workshops, laboratories and projects.",
        "To cultivate professional ethics, teamwork and lifelong learning habits.",
        "To sustain continuous improvement and academic excellence in departmental activities.",
      ],
      academicFocus: [
        { title: "Engineering Design", description: "Develop design thinking for mechanical components and systems.", icon: "mechanical" },
        { title: "Manufacturing Processes", description: "Learn production methods used in modern manufacturing environments.", icon: "workshop" },
        { title: "Thermal & Fluid Systems", description: "Understand heat transfer, fluids and energy conversion concepts.", icon: "thermal" },
        { title: "Applied Mechanics", description: "Analyse forces, motion and material behaviour in mechanical systems.", icon: "structures" },
        { title: "CAD & Modelling", description: "Use digital tools for drafting, modelling and design communication.", icon: "architecture" },
        { title: "Materials Engineering", description: "Explore material selection for strength, durability and performance.", icon: "materials" },
        { title: "Workshop Practice", description: "Build hands-on skill through machining and fabrication practice.", icon: "workshop" },
        { title: "Mechanical Projects", description: "Apply theory through mini-projects and practical demonstrations.", icon: "research" },
      ],
      labTitle: "Mechanical Laboratories & Workshops",
      labDescription: "Workshop and laboratory sessions help students convert mechanical theory into practical engineering skill.",
      labSpaces: [
        { title: "Mechanical Workshop", description: "Hands-on fabrication and workshop practice.", image: "/images/Gallery/mechanical.jpg" },
        { title: "Mechanical Lab", description: "Experiments supporting thermal, fluid and applied mechanics learning.", image: "/images/Gallery/lab4.JPG" },
        { title: "Equipment Practice Area", description: "Guided practice with engineering equipment and setups.", image: "/images/Gallery/lab5.JPG" },
        { title: "Engineering Laboratory", description: "Collaborative space for mechanical experiments and projects.", image: "/images/Gallery/lab.JPG" },
      ],
      psoTitles: ["Mechanical System Design", "Manufacturing and Applied Practice"],
      psoDescriptions: [
        "Apply mechanical engineering principles to design and evaluate components and systems.",
        "Use manufacturing, workshop and laboratory practices to develop reliable engineering solutions.",
      ],
    }),
    buildDepartment({
      slug: "civil-engineering",
      name: "Civil Engineering",
      shortName: "CIVIL",
      degree: "B.Tech Civil Engineering",
      category: "engineering",
      icon: "civil",
      image: "/images/civil_eng.jpg",
      headerDescription: "Preparing civil engineers to design safe, sustainable and community-centred infrastructure.",
      tagline: "Plan. Build. Sustain.",
      overviewTitle: "Learn. Practise. Construct.",
      overview: [
        "The Department of Civil Engineering at SBIST is committed to quality education that transforms students into efficient and responsible infrastructure professionals. Learning spans structural concepts, materials, surveying and construction practice with emphasis on safety and sustainability.",
      ],
      vision: "To develop civil engineers who build safe, sustainable and community-centred infrastructure.",
      missionPoints: [
        "To provide strong civil engineering education through outcome-based teaching and mentoring.",
        "To develop foundations in structures, materials, surveying and construction practice.",
        "To promote laboratory and field-based learning for practical competence.",
        "To nurture ethical professionals committed to safety, sustainability and lifelong learning.",
        "To foster teamwork, continuous improvement and academic excellence.",
      ],
      academicFocus: [
        { title: "Structural Engineering", description: "Understand analysis and design concepts for civil structures.", icon: "structures" },
        { title: "Construction Materials", description: "Learn material behaviour, testing and selection for construction.", icon: "materials" },
        { title: "Surveying Practice", description: "Develop measurement and site assessment skills used in civil projects.", icon: "surveying" },
        { title: "Geotechnical Basics", description: "Explore soil behaviour and foundation-related engineering concepts.", icon: "research" },
        { title: "Transportation Basics", description: "Introduce planning and design concepts for transport infrastructure.", icon: "systems" },
        { title: "Environmental Awareness", description: "Connect civil practice with sustainability and environmental care.", icon: "security" },
        { title: "Estimation & Planning", description: "Build awareness of quantity estimation and project planning basics.", icon: "math" },
        { title: "Civil Projects", description: "Apply civil concepts through practice-oriented projects and demos.", icon: "workshop" },
      ],
      labTitle: "Civil Laboratories & Learning Spaces",
      labDescription: "Laboratory and field-oriented sessions help students connect civil theory with construction practice.",
      labSpaces: [
        { title: "Civil Laboratory", description: "Hands-on testing and civil engineering practice.", image: "/images/Gallery/civil.jpg" },
        { title: "Materials Practice", description: "Guided sessions on construction materials and testing.", image: "/images/Gallery/lab3.JPG" },
        { title: "Campus Structures Study", description: "Observe and discuss real built-environment examples on campus.", image: "/images/Gallery/main-building-side.JPG" },
        { title: "Architecture Spaces", description: "Learning spaces that support design discussion and presentations.", image: "/images/Gallery/interior4.JPG" },
      ],
      psoTitles: ["Infrastructure Design Practice", "Construction and Field Application"],
      psoDescriptions: [
        "Apply civil engineering principles to analyse and design safe infrastructure solutions.",
        "Use laboratory, surveying and construction practices to support field-ready civil applications.",
      ],
    }),
    buildDepartment({
      slug: "biomedical-engineering",
      name: "Biomedical Engineering",
      shortName: "BME",
      degree: "B.Tech Biomedical Engineering",
      category: "engineering",
      icon: "biomedical",
      image: "/images/lab5.JPG",
      headerDescription: "Integrating engineering and medical sciences for healthcare technology and device innovation.",
      tagline: "Engineer. Care. Advance.",
      overviewTitle: "Learn. Practise. Heal.",
      overview: [
        "The Department of Biomedical Engineering at SBIST blends engineering principles with medical sciences for healthcare technology and device innovation. Students explore instrumentation, biomaterials and system design that support diagnosis, therapy and medical research.",
      ],
      vision: "To prepare biomedical engineers who advance healthcare through ethical technology and interdisciplinary skill.",
      missionPoints: [
        "To provide quality biomedical engineering education through OBE and learner-centric methods.",
        "To develop foundations in medical instrumentation, biomaterials and healthcare systems.",
        "To promote practical learning through laboratories, projects and interdisciplinary exposure.",
        "To cultivate ethical responsibility and lifelong learning for healthcare technology careers.",
        "To foster continuous improvement, collaboration and academic excellence.",
      ],
      academicFocus: [
        { title: "Medical Instrumentation", description: "Understand instruments used for diagnosis and physiological measurement.", icon: "medical" },
        { title: "Biomaterials", description: "Explore materials used in medical devices and implants.", icon: "materials" },
        { title: "Biosignal Basics", description: "Learn how biological signals are acquired and interpreted.", icon: "signals" },
        { title: "Healthcare Technology", description: "Connect engineering methods with clinical and care applications.", icon: "systems" },
        { title: "Biomechanics Basics", description: "Introduce mechanical principles applied to biological systems.", icon: "mechanical" },
        { title: "Imaging Awareness", description: "Build foundational understanding of medical imaging concepts.", icon: "vision" },
        { title: "Device Design Practice", description: "Apply design thinking to biomedical device concepts and prototypes.", icon: "embedded" },
        { title: "BME Projects", description: "Demonstrate learning through guided biomedical projects.", icon: "research" },
      ],
      labTitle: "Biomedical Laboratories & Learning Spaces",
      labDescription: "Laboratory practice helps students connect biomedical theory with instrumentation and healthcare technology skills.",
      labSpaces: [
        { title: "Biomedical Lab Equipment", description: "Hands-on exposure to biomedical instruments and setups.", image: "/images/Gallery/lab5.JPG" },
        { title: "Practice Laboratory", description: "Guided experimental practice for biomedical coursework.", image: "/images/Gallery/lab.JPG" },
        { title: "Learning Space", description: "Collaborative space for mentoring and project discussions.", image: "/images/Gallery/Classroom4.JPG" },
        { title: "Computing Support Lab", description: "Digital tools supporting analysis and project work.", image: "/images/Gallery/computer-lab.JPG" },
      ],
      psoTitles: ["Healthcare Device Understanding", "Biomedical System Application"],
      psoDescriptions: [
        "Apply biomedical engineering concepts to understand and support healthcare devices and instrumentation.",
        "Use interdisciplinary methods to develop practical biomedical solutions with ethical responsibility.",
      ],
    }),
    buildDepartment({
      slug: "physics",
      name: "Physics",
      shortName: "PHY",
      degree: "Department of Physics",
      category: "science",
      icon: "research",
      image: "/images/lab.JPG",
      headerDescription: "Strengthening scientific foundations for engineering and technology through conceptual clarity and laboratory practice.",
      tagline: "Observe. Analyse. Apply.",
      overviewTitle: "Learn. Experiment. Understand.",
      overview: [
        "The Department of Physics at SBIST strengthens scientific foundations for engineering and technology programmes through conceptual clarity and laboratory practice. Students develop analytical thinking that supports applied engineering learning across disciplines.",
      ],
      vision: "To cultivate scientific temper and strong physics fundamentals that empower engineering learners.",
      missionPoints: [
        "To teach physics with clarity and relevance to modern engineering practice.",
        "To strengthen conceptual understanding through structured theory and problem-solving.",
        "To promote experimental skills through laboratory practice and observation.",
        "To nurture analytical thinking, integrity and lifelong learning.",
        "To support continuous academic improvement across science foundation courses.",
      ],
      academicFocus: [
        { title: "Mechanics & Waves", description: "Build foundations in motion, energy and wave phenomena.", icon: "mechanical" },
        { title: "Optics", description: "Explore light, optical systems and related experimental methods.", icon: "vision" },
        { title: "Electromagnetism", description: "Understand electric and magnetic concepts used in engineering.", icon: "circuits" },
        { title: "Modern Physics Basics", description: "Introduce contemporary physics ideas relevant to technology.", icon: "research" },
        { title: "Laboratory Experiments", description: "Develop measurement, observation and analysis skills.", icon: "chemistry" },
        { title: "Engineering Applications", description: "Connect physics principles to engineering contexts.", icon: "systems" },
        { title: "Problem Solving", description: "Strengthen quantitative reasoning through structured practice.", icon: "math" },
        { title: "Scientific Communication", description: "Present observations and results with clarity.", icon: "communication" },
      ],
      labTitle: "Physics Laboratories & Learning Spaces",
      labDescription: "Experimental sessions help students connect physical principles with measurement and analysis skills.",
      labSpaces: [
        { title: "Physics Laboratory", description: "Core experiments supporting physics coursework.", image: "/images/Gallery/lab.JPG" },
        { title: "Experiment Benches", description: "Guided practice for observation and measurement.", image: "/images/Gallery/lab2.JPG" },
        { title: "Physics Classroom", description: "Concept discussion and problem-solving sessions.", image: "/images/Gallery/Classroom.JPG" },
        { title: "Inspiration Space", description: "Campus spaces that encourage curiosity and learning.", image: "/images/Gallery/quotes1.JPG" },
      ],
      psoTitles: ["Experimental Physics Competence", "Applied Scientific Reasoning"],
      psoDescriptions: [
        "Apply physics concepts and laboratory methods to analyse experimental observations accurately.",
        "Use scientific reasoning to support engineering and technology learning contexts.",
      ],
    }),
    buildDepartment({
      slug: "chemistry",
      name: "Chemistry",
      shortName: "CHEM",
      degree: "Department of Chemistry",
      category: "science",
      icon: "research",
      image: "/images/lab3.JPG",
      headerDescription: "Supporting engineering education with applied chemistry concepts, materials awareness and laboratory skills.",
      tagline: "Test. Analyse. Apply.",
      overviewTitle: "Learn. Experiment. Apply.",
      overview: [
        "The Department of Chemistry at SBIST supports engineering education with applied chemistry concepts, materials awareness and laboratory skills. Learners gain confidence in experimental methods that underpin many engineering and industrial processes.",
      ],
      vision: "To build chemistry competence that strengthens engineering judgement and laboratory discipline.",
      missionPoints: [
        "To deliver chemistry teaching that is practical, safe and connected to engineering applications.",
        "To develop foundations in applied chemistry and materials awareness.",
        "To strengthen laboratory skills through structured experimental practice.",
        "To promote safety, integrity and lifelong learning among students.",
        "To support continuous improvement in science foundation education.",
      ],
      academicFocus: [
        { title: "Applied Chemistry", description: "Connect chemical principles with engineering applications.", icon: "chemistry" },
        { title: "Materials Awareness", description: "Understand chemical aspects of materials used in engineering.", icon: "materials" },
        { title: "Lab Safety & Practice", description: "Build disciplined experimental habits and safe laboratory conduct.", icon: "security" },
        { title: "Analytical Methods", description: "Introduce techniques used to analyse chemical systems.", icon: "research" },
        { title: "Environmental Chemistry Basics", description: "Explore chemistry linked to sustainability and environment.", icon: "systems" },
        { title: "Industrial Relevance", description: "Relate classroom chemistry to industrial and process contexts.", icon: "workshop" },
        { title: "Quantitative Practice", description: "Strengthen calculation and interpretation skills.", icon: "math" },
        { title: "Lab Projects", description: "Demonstrate learning through guided chemistry practice tasks.", icon: "chemistry" },
      ],
      labTitle: "Chemistry Laboratories & Learning Spaces",
      labDescription: "Laboratory sessions help students practise chemical methods safely and connect theory with experiment.",
      labSpaces: [
        { title: "Chemistry Laboratory", description: "Hands-on chemistry experiments and collaboration.", image: "/images/Gallery/lab3.JPG" },
        { title: "Lab Practice Area", description: "Guided practice supporting chemistry coursework.", image: "/images/Gallery/lab4.JPG" },
        { title: "Classroom Learning", description: "Concept discussion and application-focused teaching.", image: "/images/Gallery/Classroom2.JPG" },
        { title: "Campus Learning Spaces", description: "Additional spaces supporting mentoring and study.", image: "/images/Gallery/interior2.JPG" },
      ],
      psoTitles: ["Applied Chemistry Practice", "Laboratory Competence"],
      psoDescriptions: [
        "Apply chemistry concepts to engineering-relevant materials and process contexts.",
        "Demonstrate safe laboratory practice and accurate experimental interpretation.",
      ],
    }),
    buildDepartment({
      slug: "maths",
      name: "Maths",
      shortName: "MATH",
      degree: "Department of Mathematics",
      category: "science",
      icon: "programs",
      image: "/images/Classroom.JPG",
      headerDescription: "Providing the analytical backbone for engineering and technology through rigorous mathematical foundations.",
      tagline: "Think. Model. Solve.",
      overviewTitle: "Learn. Practise. Reason.",
      overview: [
        "The Department of Maths at SBIST provides the analytical backbone for engineering and technology programmes through rigorous mathematical foundations. Students develop problem-solving habits essential for modelling, computation and advanced technical study.",
      ],
      vision: "To make mathematics a strength for every SBIST learner across engineering and professional programmes.",
      missionPoints: [
        "To teach mathematics with clarity, practice and direct relevance to technical education.",
        "To develop strong foundations in engineering mathematics and analytical reasoning.",
        "To strengthen problem-solving through continuous practice and mentoring.",
        "To promote precision, integrity and lifelong learning habits.",
        "To support academic excellence across foundation mathematics courses.",
      ],
      academicFocus: [
        { title: "Engineering Mathematics", description: "Build core mathematical tools used across engineering programmes.", icon: "math" },
        { title: "Calculus & Analysis", description: "Strengthen understanding of change, rates and continuous models.", icon: "algorithms" },
        { title: "Linear Algebra", description: "Work with matrices, vectors and linear system methods.", icon: "architecture" },
        { title: "Differential Equations", description: "Model dynamic systems relevant to engineering applications.", icon: "signals" },
        { title: "Probability & Statistics", description: "Introduce data-oriented reasoning and uncertainty concepts.", icon: "databases" },
        { title: "Numerical Methods", description: "Explore computational approaches for mathematical problems.", icon: "programming" },
        { title: "Problem Solving Practice", description: "Develop confidence through structured exercise and review.", icon: "research" },
        { title: "Mathematical Communication", description: "Explain methods and solutions with clarity and precision.", icon: "communication" },
      ],
      labTitle: "Mathematics Learning Spaces",
      labDescription: "Classrooms and study spaces support practice-oriented mathematics learning and mentoring.",
      labSpaces: [
        { title: "Mathematics Classroom", description: "Concept teaching and guided problem-solving.", image: "/images/Gallery/Classroom.JPG" },
        { title: "Smart Classroom", description: "Technology-enabled sessions for interactive learning.", image: "/images/Gallery/Classroom3.JPG" },
        { title: "Study Stations", description: "Focused spaces for practice and peer learning.", image: "/images/Gallery/wrokstation.JPG" },
        { title: "Focus Zones", description: "Quiet zones supporting concentrated mathematical practice.", image: "/images/Gallery/workstation-quotes.JPG" },
      ],
      psoTitles: ["Mathematical Modelling Skill", "Analytical Problem Solving"],
      psoDescriptions: [
        "Apply mathematical methods to model and interpret engineering and technical problems.",
        "Demonstrate analytical problem-solving through structured practice and clear reasoning.",
      ],
    }),
    buildDepartment({
      slug: "languages",
      name: "Languages",
      shortName: "LANG",
      degree: "Department of Languages",
      category: "humanities",
      icon: "library",
      image: "/images/Classroom4.JPG",
      headerDescription: "Building communication competence for academic writing, presentations and professional interaction.",
      tagline: "Read. Write. Express.",
      overviewTitle: "Learn. Practise. Communicate.",
      overview: [
        "The Department of Languages at SBIST builds communication competence that supports academic writing, presentations and professional interaction. Students strengthen English and communication skills essential for placements, teamwork and lifelong learning.",
      ],
      vision: "To develop confident communicators who express ideas clearly in academic and professional settings.",
      missionPoints: [
        "To nurture language and communication skills through interactive teaching and continuous feedback.",
        "To strengthen academic writing, reading and presentation abilities.",
        "To promote confident professional communication for placements and workplace readiness.",
        "To encourage ethical communication, collaboration and lifelong learning.",
        "To support continuous improvement in language education across programmes.",
      ],
      academicFocus: [
        { title: "Professional Communication", description: "Develop workplace communication skills for interviews and teamwork.", icon: "communication" },
        { title: "Academic Writing", description: "Strengthen clarity, structure and correctness in written expression.", icon: "language" },
        { title: "Presentation Skills", description: "Build confidence in speaking, storytelling and audience engagement.", icon: "vision" },
        { title: "Reading & Comprehension", description: "Improve analytical reading for academic and professional texts.", icon: "research" },
        { title: "Grammar & Usage", description: "Reinforce accurate language use through guided practice.", icon: "math" },
        { title: "Listening Skills", description: "Develop attentive listening for discussions and professional settings.", icon: "signals" },
        { title: "Soft Skills Practice", description: "Support interpersonal communication and workplace readiness.", icon: "business" },
        { title: "Language Lab Practice", description: "Apply communication skills through interactive practice sessions.", icon: "systems" },
      ],
      labTitle: "Language Learning Spaces",
      labDescription: "Classrooms and practice spaces help students strengthen communication through guided interaction.",
      labSpaces: [
        { title: "Language Classroom", description: "Interactive sessions for communication skill development.", image: "/images/Gallery/Classroom4.JPG" },
        { title: "Library Study", description: "Reading and writing practice in a focused study environment.", image: "/images/students-library.jpg" },
        { title: "Campus Communication Spaces", description: "Spaces that support mentoring and student interaction.", image: "/images/Gallery/reception.JPG" },
        { title: "Auditorium Practice", description: "Presentation practice in larger speaking environments.", image: "/images/Gallery/auditorium.JPG" },
      ],
      psoTitles: ["Professional Communication Competence", "Academic Language Proficiency"],
      psoDescriptions: [
        "Communicate effectively in professional and collaborative settings with clarity and confidence.",
        "Apply academic reading and writing skills to support learning and presentation across programmes.",
      ],
    }),
    buildDepartment({
      slug: "computer-applications",
      name: "Computer Applications",
      shortName: "BCA",
      degree: "BCA",
      category: "applications",
      icon: "bca",
      image: "/images/computer2.JPG",
      headerDescription: "Preparing application-oriented computing graduates through programming, databases and project practice.",
      tagline: "Code. Create. Deploy.",
      overviewTitle: "Learn. Practise. Build.",
      overview: [
        "Computer Applications at SBIST covers software development, databases and applied computing pathways for IT careers. The programme balances programming fundamentals with practical application development and project experience.",
      ],
      vision: "To prepare application-oriented computing graduates ready for industry and higher studies.",
      missionPoints: [
        "To provide practical computer applications education through coding practice and mentoring.",
        "To develop foundations in programming, databases and software application development.",
        "To strengthen project experience and industry-oriented skills.",
        "To cultivate ethical computing practice and lifelong learning.",
        "To foster continuous improvement and academic excellence in the department.",
      ],
      academicFocus: [
        { title: "Programming Fundamentals", description: "Build coding proficiency through structured practice.", icon: "programming" },
        { title: "Data Structures", description: "Organise and process data efficiently for applications.", icon: "algorithms" },
        { title: "Database Systems", description: "Design and manage data for reliable software applications.", icon: "databases" },
        { title: "Web Technologies", description: "Develop application interfaces and web-based solutions.", icon: "systems" },
        { title: "Software Engineering Basics", description: "Follow structured approaches to build maintainable software.", icon: "architecture" },
        { title: "Operating Systems Basics", description: "Understand system concepts that support applications.", icon: "embedded" },
        { title: "Cyber Awareness", description: "Practise secure coding and responsible computing habits.", icon: "security" },
        { title: "Application Projects", description: "Demonstrate learning through mini-projects and demos.", icon: "workshop" },
      ],
      labTitle: "Computer Applications Laboratories",
      labDescription: "Computing laboratories help students practise programming, databases and application development.",
      labSpaces: [
        { title: "Applications Lab", description: "Hands-on software and application development practice.", image: "/images/Gallery/computer2.JPG" },
        { title: "Coding Desks", description: "Individual workstations for programming coursework.", image: "/images/Gallery/computer1.JPG" },
        { title: "IT Laboratory", description: "Guided laboratory sessions for computer applications.", image: "/images/Gallery/computer-lab.JPG" },
        { title: "Learning Classroom", description: "Technology-enabled classroom for applied computing learning.", image: "/images/Gallery/Classroom3.JPG" },
      ],
      psoTitles: ["Application Development Skill", "Data-Driven Software Practice"],
      psoDescriptions: [
        "Design and develop software applications using programming and software engineering practices.",
        "Apply database and computing concepts to build reliable, data-driven solutions.",
      ],
      activities: [
        { title: "Coding Practice", description: "Build confidence through programming exercises and problem-solving challenges." },
        ...studentDevelopmentDefaults.slice(1),
      ],
    }),
    buildDepartment({
      slug: "management",
      name: "Management",
      shortName: "BBA",
      degree: "BBA",
      category: "management",
      icon: "bba",
      image: "/images/entrepreneur-summit.jpg",
      headerDescription: "Developing ethical, capable management graduates through business fundamentals and practical exposure.",
      tagline: "Lead. Decide. Grow.",
      overviewTitle: "Learn. Practise. Lead.",
      overview: [
        "The Department of Management at SBIST offers business fundamentals, entrepreneurship exposure and industry-ready managerial skills through the BBA pathway. Students learn organisational behaviour, marketing, finance basics and leadership practices suited to modern workplaces.",
      ],
      vision: "To develop ethical, capable management graduates who lead teams and create value in organisations.",
      missionPoints: [
        "To deliver management education that blends theory, case discussion and practical exposure.",
        "To develop foundations in marketing, finance, people management and entrepreneurship.",
        "To strengthen communication, teamwork and decision-making skills.",
        "To promote ethical leadership and lifelong professional learning.",
        "To foster continuous improvement and academic excellence in management education.",
      ],
      academicFocus: [
        { title: "Business Fundamentals", description: "Understand core concepts that drive organisations and markets.", icon: "business" },
        { title: "Marketing Basics", description: "Explore customer value, branding and market communication ideas.", icon: "communication" },
        { title: "Finance Awareness", description: "Build comfort with financial basics used in business decisions.", icon: "finance" },
        { title: "Organisational Behaviour", description: "Learn how people, teams and culture shape workplace performance.", icon: "research" },
        { title: "Entrepreneurship Mindset", description: "Develop initiative, opportunity recognition and venture thinking.", icon: "workshop" },
        { title: "Operations Basics", description: "Introduce process thinking for efficient business operations.", icon: "systems" },
        { title: "Business Communication", description: "Strengthen professional writing, pitching and presentation skills.", icon: "language" },
        { title: "Case Practice", description: "Apply concepts through discussions, cases and practical exercises.", icon: "algorithms" },
      ],
      labTitle: "Management Learning Spaces",
      labDescription: "Seminar halls and classrooms support case discussion, presentations and management practice.",
      labSpaces: [
        { title: "Study Space", description: "Focused space for reading, analysis and assignment work.", image: "/images/students-library.jpg" },
        { title: "Seminar Auditorium", description: "Venue for seminars, talks and student presentations.", image: "/images/Gallery/auditorium.JPG" },
        { title: "Management Classroom", description: "Interactive classroom for case and concept discussions.", image: "/images/Gallery/Classroom2.JPG" },
        { title: "Entrepreneurship Events", description: "Spaces that host entrepreneurship and leadership activities.", image: "/images/entrepreneur-summit.jpg" },
      ],
      psoTitles: ["Managerial Decision Skills", "Entrepreneurial and Team Practice"],
      psoDescriptions: [
        "Apply management concepts to analyse business situations and support sound decisions.",
        "Demonstrate teamwork, communication and entrepreneurial thinking in practical management contexts.",
      ],
    }),
  ];
}

export function getDepartmentBySlug(slug: string): DepartmentPageContent | undefined {
  return departmentPages.find((dept) => dept.slug === slug);
}

export function getAllDepartmentSlugs(): string[] {
  return departmentPages.map((dept) => dept.slug);
}

export const departmentsIndexContent = {
  header: {
    title: "Departments",
    description:
      "Explore academic departments at SBIST - engineering, sciences, languages, computer applications and management.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Departments", href: "/departments" },
    ],
    backgroundImage: "/images/classroom1.jpg",
  },
};
