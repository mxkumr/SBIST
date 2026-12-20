import { stockImages } from "@/lib/home-content";

export const academicSchedulePageContent = {
  header: {
    title: "Academic Schedule",
    description:
      "Odd semester 2026-2027 academic schedules for UG B.Tech First Year and Second Year, covering classes, assessments and examinations.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Academics", href: "/academics" },
      { label: "Academic Schedule", href: "/academics/academic-schedule" },
    ],
    backgroundImage: "/images/classroom1.jpg",
  },
  intro: {
    eyebrow: "Academics",
    title: "Odd semester schedule",
    description:
      "Official academic schedules for UG B.Tech First Year and Second Year. Browse the signed circulars, lesson plans and internal assessment dates below, or download the PDF for each year.",
    note: "Odd Semester 2026-2027.",
  },
  schedules: [
    {
      id: "btech-first-year",
      title: "B.Tech First Year",
      subtitle: "Odd Semester 2026-2027",
      description:
        "Class commencement on 15.09.2026, internal assessments, last working day, and end-semester practical and theory examinations, with the first-year lesson plan.",
      pdfHref: "/docs/Academic%20Schedule/Academic%20Schedule%20B.Tech%201st%20Year.pdf",
      pdfLabel: "Download First Year PDF",
      pages: [
        {
          src: "/images/academic-schedules/btech-1st-year-p1.jpg",
          alt: "Academic Schedule for UG B.Tech First Year circular - Odd Semester 2026-2027",
          width: 1400,
          height: 1982,
        },
        {
          src: "/images/academic-schedules/btech-1st-year-p2.jpg",
          alt: "Lesson plan and internal assessment schedule for First Year B.Tech",
          width: 1400,
          height: 1982,
        },
      ],
    },
    {
      id: "btech-second-year",
      title: "B.Tech Second Year",
      subtitle: "Odd Semester 2026-2027",
      description:
        "Class commencement on 17.09.2026, internal assessments, last working day, and end-semester practical and theory examinations, with the second-year lesson plan.",
      pdfHref: "/docs/Academic%20Schedule/Academic%20Schedule%20B.Tech%202nd%20Year.pdf",
      pdfLabel: "Download Second Year PDF",
      pages: [
        {
          src: "/images/academic-schedules/btech-2nd-year-p1.jpg",
          alt: "Academic Schedule for UG B.Tech Second Year circular - Odd Semester 2026-2027",
          width: 1400,
          height: 1982,
        },
        {
          src: "/images/academic-schedules/btech-2nd-year-p2.jpg",
          alt: "Lesson plan and internal assessment schedule for Second Year B.Tech",
          width: 1400,
          height: 1982,
        },
      ],
    },
  ],
  cta: {
    title: "Plan your semester with SBIST",
    description:
      "Explore programmes, the academic calendar and admissions while you follow the academic schedule.",
    primaryLabel: "Explore Academics",
    primaryHref: "/academics",
    secondaryLabel: "Academic Calendar",
    secondaryHref: "/academics/academic-calendar",
    image: stockImages.students,
  },
};
