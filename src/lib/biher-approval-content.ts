import type { NavIconName } from "@/lib/navigation";
import { stockImages } from "@/lib/home-content";

export type BiherDocument = {
  id: string;
  title: string;
  shortTitle: string;
  year: string;
  type: "Approval";
  description: string;
  fileName: string;
  href: string;
};

export const biherDocuments: BiherDocument[] = [
  {
    id: "biher-approval",
    title: "BIHER Approval Document",
    shortTitle: "BIHER Approval",
    year: "Current",
    type: "Approval",
    description:
      "Official BIHER affiliation and approval documentation for Sree Balaji Institute of Science and Technology.",
    fileName: "BIHER-Approval.pdf",
    href: "/docs/biher/biher-approval.pdf",
  },
];

export const biherApprovalPageContent = {
  header: {
    title: "BIHER Affiliation",
    description:
      "View BIHER affiliation and approval documentation for Sree Balaji Institute of Science and Technology.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "BIHER Affiliation", href: "/about/approvals/biher" },
    ],
    backgroundImage: stockImages.campus,
  },
  overview: {
    eyebrow: "University Affiliation",
    title: "Constituent Institution of BIHER",
    paragraphs: [
      "SBIST is a constituent institution of Bharath Institute of Higher Education and Research (BIHER), declared as a Deemed to be University under Section 3 of the UGC Act, 1956, Chennai.",
      "BIHER affiliation ensures academic standards, curriculum alignment and university-level recognition for programmes offered at our Chromepet campus.",
    ],
    highlights: [
      {
        title: "Deemed University",
        description: "Affiliated under BIHER as a Deemed to be University (UGC Act).",
        icon: "programs" as NavIconName,
      },
      {
        title: "Academic standards",
        description: "Curriculum and assessment aligned with university requirements.",
        icon: "faculty" as NavIconName,
      },
      {
        title: "Official records",
        description: "BIHER approval documentation available to view and download.",
        icon: "research" as NavIconName,
      },
    ],
  },
  documents: {
    eyebrow: "Approval Documents",
    title: "BIHER Approval Report",
    description:
      "Preview the BIHER approval document page by page on this site, or download the official PDF.",
  },
  sidebar: {
    title: "Approvals",
    links: [
      { label: "BIHER Overview", href: "/about/approvals/biher#overview", icon: "about" as NavIconName },
      {
        label: "Approval Document",
        href: "/about/approvals/biher#documents",
        icon: "programs" as NavIconName,
      },
      { label: "AICTE Approval", href: "/about/approvals/aicte", icon: "requirements" as NavIconName },
      { label: "About Approvals", href: "/about#approvals", icon: "mission" as NavIconName },
    ],
  },
};
