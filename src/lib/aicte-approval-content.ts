import type { NavIconName } from "@/lib/navigation";
import { stockImages } from "@/lib/home-content";

export type AicteDocument = {
  id: string;
  title: string;
  shortTitle: string;
  year: string;
  type: "EOA" | "LOA";
  description: string;
  fileName: string;
  href: string;
};

export const aicteDocuments: AicteDocument[] = [
  {
    id: "eoa-2026-27",
    title: "Extension of Approval (EOA) Report",
    shortTitle: "EOA 2026-27",
    year: "2026-27",
    type: "EOA",
    description:
      "AICTE Extension of Approval report for the academic year 2026-27 confirming continued approval of SBIST programmes.",
    fileName: "EOA-Report-2026-27.pdf",
    href: "/docs/aicte/eoa-2026-27.pdf",
  },
  {
    id: "eoa-2025-26",
    title: "Extension of Approval (EOA) Report",
    shortTitle: "EOA 2025-26",
    year: "2025-26",
    type: "EOA",
    description:
      "AICTE Extension of Approval report for the academic year 2025-26 for Sree Balaji Institute of Science and Technology.",
    fileName: "EOA-Report-2025-26-Balaji.pdf",
    href: "/docs/aicte/eoa-2025-26.pdf",
  },
  {
    id: "loa-2024-25",
    title: "Letter of Approval (LOA)",
    shortTitle: "LOA 2024-25",
    year: "2024-25",
    type: "LOA",
    description:
      "AICTE Letter of Approval for the academic year 2024-25 affirming statutory recognition of SBIST programmes.",
    fileName: "LOA-Report-2024-25-Balaji.pdf",
    href: "/docs/aicte/loa-2024-25.pdf",
  },
];

export const aicteApprovalPageContent = {
  header: {
    title: "AICTE Approval",
    description:
      "View year-wise AICTE Extension of Approval (EOA) and Letter of Approval (LOA) reports for Sree Balaji Institute of Science and Technology.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "AICTE Approval", href: "/about/approvals/aicte" },
    ],
    backgroundImage: stockImages.campus,
  },
  overview: {
    eyebrow: "Statutory Approval",
    title: "Approved by AICTE, New Delhi",
    paragraphs: [
      "Sree Balaji Institute of Science and Technology is approved by the All India Council for Technical Education (AICTE), New Delhi, for its technical and professional programmes.",
      "AICTE approval affirms that SBIST meets national standards for curriculum, infrastructure, faculty and academic delivery. Year-wise Extension of Approval (EOA) and Letter of Approval (LOA) documents are published here for transparency.",
    ],
    highlights: [
      {
        title: "National recognition",
        description: "AICTE approval for engineering and professional programmes.",
        icon: "requirements" as NavIconName,
      },
      {
        title: "Year-wise EOA",
        description: "Extension of Approval reports published for successive academic years.",
        icon: "programs" as NavIconName,
      },
      {
        title: "Transparent records",
        description: "Official LOA and EOA PDFs available to view and download on this page.",
        icon: "research" as NavIconName,
      },
    ],
  },
  documents: {
    eyebrow: "Approval Documents",
    title: "Year-wise EOA & LOA Reports",
    description:
      "Select a report to preview it page by page on this site, or download the official PDF.",
  },
  sidebar: {
    title: "Approvals",
    links: [
      { label: "AICTE Overview", href: "/about/approvals/aicte#overview", icon: "about" as NavIconName },
      {
        label: "Year-wise Reports",
        href: "/about/approvals/aicte#documents",
        icon: "requirements" as NavIconName,
      },
      { label: "About Approvals", href: "/about#approvals", icon: "mission" as NavIconName },
      { label: "BIHER Affiliation", href: "/about/approvals/biher", icon: "programs" as NavIconName },
    ],
  },
};
