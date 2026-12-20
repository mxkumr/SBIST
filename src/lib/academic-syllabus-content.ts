import { stockImages } from "@/lib/home-content";

export const academicSyllabusPageContent = {
  header: {
    title: "Syllabus",
    description:
      "Term syllabi and curriculum documents for BBA, BCA, Biomedical Engineering and Computer Science.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Academics", href: "/academics" },
      { label: "Syllabus", href: "/academics/syllabus" },
    ],
    backgroundImage: "/images/classroom1.jpg",
  },
  intro: {
    eyebrow: "Academics",
    title: "Programme syllabus",
    description:
      "Official syllabus and curriculum documents for BBA Term I, BCA Term I, B.Tech Biomedical Engineering and B.Tech Computer Science. Open a document in the viewer below, or download the PDF.",
    note: "Choice Based Flexible Credit System.",
  },
  documents: [
    {
      id: "bba-term-1",
      title: "BBA Term I",
      subtitle: "BBA Term I Syllabus",
      description:
        "Bachelor of Business Administration course implementation plan for Term I, covering languages, English, management core papers and value-added courses.",
      pdfHref: "/docs/Syllabus/BBA%20Term%201%20Syllabus.pdf",
      downloadName: "BBA Term 1 Syllabus.pdf",
    },
    {
      id: "bca-term-1",
      title: "BCA Term I",
      subtitle: "BCA Term I Syllabus",
      description:
        "Bachelor of Computer Application R-24 course implementation plan for Term I, covering languages, English, programming, digital logic and supporting papers.",
      pdfHref: "/docs/Syllabus/BCA%20Term%201%20Syllabus.pdf",
      downloadName: "BCA Term 1 Syllabus.pdf",
    },
    {
      id: "bm-curriculum",
      title: "Biomedical Engineering",
      subtitle: "B.Tech Biomedical Engineering Curriculum and Syllabus",
      description:
        "School of Bio-Engineering curriculum and syllabus for B.Tech Biomedical Engineering under the Choice Based Flexible Credit System.",
      pdfHref: "/docs/Syllabus/BM_2%20term_Curriculum_2%20term%20syllabus.pdf",
      downloadName: "BM_2 term_Curriculum_2 term syllabus.pdf",
    },
    {
      id: "cs-curriculum",
      title: "Computer Science",
      subtitle: "B.Tech Computer Science Curriculum and Syllabus",
      description:
        "School of Computing curriculum and syllabus for B.Tech Computer Science under the Choice Based Flexible Credit System, R-24.",
      pdfHref: "/docs/Syllabus/CS_8%20term_Curriculum_3%20term%20syllabus.pdf",
      downloadName: "CS_8 term_Curriculum_3 term syllabus.pdf",
    },
  ],
  cta: {
    title: "Plan your semester with SBIST",
    description:
      "Explore programmes, the academic calendar and admissions alongside the official syllabus.",
    primaryLabel: "Explore Academics",
    primaryHref: "/academics",
    secondaryLabel: "Academic Calendar",
    secondaryHref: "/academics/academic-calendar",
    image: stockImages.students,
  },
};
