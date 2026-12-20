import { stockImages } from "@/lib/home-content";

export const academicCalendarPageContent = {
  header: {
    title: "Academic Calendar",
    description:
      "Odd semester schedule for Sep 2026 - Feb 2027 covering classwork, assessments, holidays and examinations.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Academics", href: "/academics" },
      { label: "Academic Calendar", href: "/academics/academic-calendar" },
    ],
    backgroundImage: "/images/classroom1.jpg",
  },
  intro: {
    eyebrow: "Academics",
    title: "Odd semester calendar",
    description:
      "Official academic calendars for First Year (CS & BM), Second Year (CS), and First Year (BBA/BCA). Browse the signed calendar pages below, or download the PDF for each batch.",
    note: "Reopening for the next semester: 10 February 2027.",
  },
  calendars: [
    {
      id: "first-year-cs-bm",
      title: "First Year - CS & BM",
      subtitle: "Sep 2026 to Feb 2027 (Odd Semester)",
      description:
        "Induction programme, commencement of first-year classes, unit completion milestones, CAT1 / CAT2 and end-semester examinations.",
      pdfHref: "/docs/Academic%20Calendars/Academic%20calendar%20-%20First%20Year%20CS%20and%20BM.pdf",
      pdfLabel: "Download First Year PDF",
      pages: [
        {
          src: "/images/academic-calendars/first-year-cs-bm-p1.jpg",
          alt: "First Year CS and BM academic calendar page 1 - September to October 2026",
        },
        {
          src: "/images/academic-calendars/first-year-cs-bm-p2.jpg",
          alt: "First Year CS and BM academic calendar page 2 - October to December 2026",
        },
        {
          src: "/images/academic-calendars/first-year-cs-bm-p3.jpg",
          alt: "First Year CS and BM academic calendar page 3 - December 2026 to February 2027",
        },
      ],
    },
    {
      id: "second-year-cs",
      title: "Second Year - CS",
      subtitle: "Sep 2026 to Feb 2027 (Odd Semester)",
      description:
        "Commencement of second-year classes through unit milestones, CAT1 / CAT2, last working day and end-semester practical and theory examinations.",
      pdfHref: "/docs/Academic%20Calendars/Academic%20calendar%20-%20Second%20Year%20CS.pdf",
      pdfLabel: "Download Second Year PDF",
      pages: [
        {
          src: "/images/academic-calendars/second-year-cs-p1.jpg",
          alt: "Second Year CS academic calendar page 1 - September to November 2026",
        },
        {
          src: "/images/academic-calendars/second-year-cs-p2.jpg",
          alt: "Second Year CS academic calendar page 2 - November to December 2026",
        },
        {
          src: "/images/academic-calendars/second-year-cs-p3.jpg",
          alt: "Second Year CS academic calendar page 3 - December 2026 to February 2027",
        },
      ],
    },
    {
      id: "first-year-bba-bca",
      title: "First Year - BBA & BCA",
      subtitle: "Sep 2026 to Feb 2027 (Odd Semester)",
      description:
        "Induction programme, commencement of first-year BBA/BCA classes, unit completion milestones, CAT1 / CAT2 / CAT3 and end-semester examinations.",
      pdfHref: "/docs/Academic%20Calendars/Academic%20Calender%20BBA%20%26%20BCA.pdf",
      pdfLabel: "Download BBA & BCA PDF",
      pages: [
        {
          src: "/images/academic-calendars/bba-bca-p1.jpg",
          alt: "First Year BBA and BCA academic calendar page 1 - September to October 2026",
          width: 1400,
          height: 2000,
        },
        {
          src: "/images/academic-calendars/bba-bca-p2.jpg",
          alt: "First Year BBA and BCA academic calendar page 2 - October to December 2026",
          width: 1400,
          height: 1955,
        },
        {
          src: "/images/academic-calendars/bba-bca-p3.jpg",
          alt: "First Year BBA and BCA academic calendar page 3 - December 2026 to February 2027",
          width: 1400,
          height: 1967,
        },
      ],
    },
  ],
  cta: {
    title: "Plan your semester with SBIST",
    description:
      "Explore programmes, department details and admissions while you follow the academic calendar.",
    primaryLabel: "Explore Academics",
    primaryHref: "/academics",
    secondaryLabel: "Contact Us",
    secondaryHref: "/contact",
    image: stockImages.students,
  },
};
