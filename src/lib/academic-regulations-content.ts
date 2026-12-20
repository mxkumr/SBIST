import { stockImages } from "@/lib/home-content";

export const academicRegulationsPageContent = {
  header: {
    title: "Regulations",
    description:
      "Academic regulations R2024 for B.Tech and R24 regulations for BBA and BCA, under the Choice Based Flexible Credit System.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Academics", href: "/academics" },
      { label: "Regulations", href: "/academics/regulations" },
    ],
    backgroundImage: "/images/classroom1.jpg",
  },
  intro: {
    eyebrow: "Academics",
    title: "Academic regulations",
    description:
      "Official academic regulations for B.Tech (R-2024) and BBA / BCA (R24). Open a document in the viewer below, or download the PDF.",
    note: "Choice Based Flexible Credit System.",
  },
  documents: [
    {
      id: "btech-r2024",
      title: "B.Tech - R2024",
      subtitle: "Academic Regulations R-2024",
      description:
        "Bachelor of Technology (B.Tech. - Four Years) regulations under the Choice Based Flexible Credit System, Academic Year 2024-25.",
      pdfHref: "/docs/Regulations/ACADEMIC%20REGULATIONS%20R2024.pdf",
      downloadName: "ACADEMIC REGULATIONS R2024.pdf",
    },
    {
      id: "bba-bca-r24",
      title: "BBA & BCA - R24",
      subtitle: "UG Arts & Science Academic Regulations 2024",
      description:
        "Faculty of Arts and Science undergraduate regulations for BBA and BCA under the Choice Based Flexible Credit System.",
      pdfHref: "/docs/Regulations/R24%20BBA%20%26%20BCA%20Regulations.pdf",
      downloadName: "R24 BBA & BCA Regulations.pdf",
    },
  ],
  cta: {
    title: "Plan your semester with SBIST",
    description:
      "Explore programmes, the academic calendar and admissions alongside the official regulations.",
    primaryLabel: "Explore Academics",
    primaryHref: "/academics",
    secondaryLabel: "Academic Calendar",
    secondaryHref: "/academics/academic-calendar",
    image: stockImages.students,
  },
};
