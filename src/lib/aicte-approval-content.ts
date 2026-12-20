import type { NavIconName } from "@/lib/navigation";
import { stockImages } from "@/lib/home-content";

export type AicteDocument = {
  id: string;
  title: string;
  shortTitle: string;
  year: string;
  type: "EOA" | "LOA" | "Essential" | "Desirable" | "Other";
  description: string;
  fileName: string;
  href: string;
  number?: string;
  group?: string;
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


export type AicteDocumentGroup = {
  id: string;
  title: string;
  description: string;
  sectionId: string;
  documents: AicteDocument[];
};

function approvalDoc(
  group: string,
  folder: string,
  fileName: string,
  title: string,
  number: string,
): AicteDocument {
  const encodedFolder = encodeURIComponent(folder);
  const encodedFile = encodeURIComponent(fileName);
  return {
    id: `${group}-${number || fileName}`,
    title,
    shortTitle: title,
    year: "",
    type: group === "essential" ? "Essential" : group === "desirable" ? "Desirable" : "Other",
    description: title,
    fileName,
    href: `/docs/${encodeURIComponent("AICTE Approval")}/${encodedFolder}/${encodedFile}`,
    number,
    group,
  };
}

export const aicteEssentialDocuments: AicteDocument[] = [
  approvalDoc("essential", "Essential Documents", "01_ESTABLISHMENT OF ONLINE GRIEVANCE REDRESSAL MECHANISM.pdf", "ESTABLISHMENT OF ONLINE GRIEVANCE REDRESSAL MECHANISM", "01"),
  approvalDoc("essential", "Essential Documents", "02_Anti-Ragging.pdf", "Anti-Ragging", "02"),
  approvalDoc("essential", "Essential Documents", "03_Establishment of Grievance Redressal Committee.pdf", "Establishment of Grievance Redressal Committee", "03"),
  approvalDoc("essential", "Essential Documents", "04_Establishment of Internal Committee.pdf", "Establishment of Internal Committee", "04"),
  approvalDoc("essential", "Essential Documents", "05_ESTABLISHMENT OF COMMITTEE FOR SCHEDULED CASTES.pdf", "ESTABLISHMENT OF COMMITTEE FOR SCHEDULED CASTES", "05"),
  approvalDoc("essential", "Essential Documents", "06_INTERNAL QUALITY ASSURANCE CELL.pdf", "INTERNAL QUALITY ASSURANCE CELL", "06"),
  approvalDoc("essential", "Essential Documents", "07_BARRIER-FREE ENVIRONMENT.pdf", "BARRIER-FREE ENVIRONMENT", "07"),
  approvalDoc("essential", "Essential Documents", "08_FIRE AND SECURITY FACILITY.pdf", "FIRE AND SECURITY FACILITY", "08"),
  approvalDoc("essential", "Essential Documents", "09_TEACHER TRAINING POLICY.pdf", "TEACHER TRAINING POLICY", "09"),
  approvalDoc("essential", "Essential Documents", "10_MoUs with Industries.pdf", "MoUs with Industries", "10"),
  approvalDoc("essential", "Essential Documents", "11_COMPLIANCE OF THE ACADEMIC BANK OF CREDI.pdf", "COMPLIANCE OF THE ACADEMIC BANK OF CREDI", "11"),
  approvalDoc("essential", "Essential Documents", "12_Implementation of security and safety measures (1).pdf", "Implementation of security and safety measures (1)", "12"),
  approvalDoc("essential", "Essential Documents", "13_Implementation of Food Safety and Standards Act.pdf", "Implementation of Food Safety and Standards Act", "13"),
  approvalDoc("essential", "Essential Documents", "14_Implementation of Digital Payment System v2.pdf", "Implementation of Digital Payment System v2", "14"),
  approvalDoc("essential", "Essential Documents", "15_Display of information submitted to AICTE.pdf", "Display of information submitted to AICTE", "15"),
  approvalDoc("essential", "Essential Documents", "16_POTABLE WATER SUPPLY AND OUTLETS.pdf", "POTABLE WATER SUPPLY AND OUTLETS", "16"),
  approvalDoc("essential", "Essential Documents", "17_Electrical grid power supply generation v2.pdf", "Electrical grid power supply generation v2", "17"),
  approvalDoc("essential", "Essential Documents", "18_BACKUP ELECTRIC SUPPLY.pdf", "BACKUP ELECTRIC SUPPLY", "18"),
  approvalDoc("essential", "Essential Documents", "19_sports facilities.pdf", "sports facilities", "19"),
  approvalDoc("essential", "Essential Documents", "20_WASTE MANAGEMENT AND ENVIRONMENT IMPROVEMENT MEASURES.pdf", "WASTE MANAGEMENT AND ENVIRONMENT IMPROVEMENT MEASURES", "20"),
  approvalDoc("essential", "Essential Documents", "21_SEWAGE DISPOSAL SYSTEM.pdf", "SEWAGE DISPOSAL SYSTEM", "21"),
  approvalDoc("essential", "Essential Documents", "22_AICTE Feedback Facility Display v2.pdf", "AICTE Feedback Facility Display v2", "22"),
  approvalDoc("essential", "Essential Documents", "23_FIRST AID, MEDICAL AND COUNSELLING FACILITIES.pdf", "FIRST AID, MEDICAL AND COUNSELLING FACILITIES", "23"),
  approvalDoc("essential", "Essential Documents", "24_Insurance for Students.pdf", "Insurance for Students", "24"),
  approvalDoc("essential", "Essential Documents", "25_Group Accident Policy to be provided for the Employees.pdf", "Group Accident Policy to be provided for the Employees", "25"),
  approvalDoc("essential", "Essential Documents", "26_All Weather Motorized Road.pdf", "All Weather Motorized Road", "26"),
  approvalDoc("essential", "Essential Documents", "27_INDUSTRY–INSTITUTE INTERACTION CELL (IIIC).pdf", "INDUSTRY–INSTITUTE INTERACTION CELL (IIIC)", "27"),
  approvalDoc("essential", "Essential Documents", "28_AICTE Approvals (LOI_LOA_EOA) V2.pdf", "AICTE Approvals (LOI LOA EOA) V2", "28"),
  approvalDoc("essential", "Essential Documents", "29_APPOINTMENT OF STUDENT COUNSELLOR.pdf", "APPOINTMENT OF STUDENT COUNSELLOR", "29"),
  approvalDoc("essential", "Essential Documents", "30_VEHICLE PARKING FACILITY.pdf", "VEHICLE PARKING FACILITY", "30"),
  approvalDoc("essential", "Essential Documents", "31_Notice board.pdf", "Notice board", "31"),
  approvalDoc("essential", "Essential Documents", "32_DISPLAY OF COURSE AND APPROVED INTAKE.pdf", "DISPLAY OF COURSE AND APPROVED INTAKE", "32"),
  approvalDoc("essential", "Essential Documents", "33_IMPLEMENTATION OF MANDATORY INTERNSHIP POLICY FOR STUDENTS.pdf", "IMPLEMENTATION OF MANDATORY INTERNSHIP POLICY FOR STUDENTS", "33"),
  approvalDoc("essential", "Essential Documents", "34_Establishment_of_24x7_Women_Helpline.pdf", "Establishment of 24x7 Women Helpline", "34"),
  approvalDoc("essential", "Essential Documents", "35_ESTABLISHMENT OF A PLATFORM FOR HIRING COUNSELLORS.pdf", "ESTABLISHMENT OF A PLATFORM FOR HIRING COUNSELLORS", "35"),
  approvalDoc("essential", "Essential Documents", "36_INBUILT MECHANISM FOR SOCIAL AND EMOTIONAL LEARNING.pdf", "INBUILT MECHANISM FOR SOCIAL AND EMOTIONAL LEARNING", "36"),
  approvalDoc("essential", "Essential Documents", "37_ELECTIVES MANDATORILY THROUGH SWAYAM-NPTEL.pdf", "ELECTIVES MANDATORILY THROUGH SWAYAM-NPTEL", "37"),
  approvalDoc("essential", "Essential Documents", "38_Language Laboratory Facility V2.pdf", "Language Laboratory Facility V2", "38"),
  approvalDoc("essential", "Essential Documents", "39_INTERNSHIP MADE COMPULSORY FOR ALL FINAL YEAR STUDENTS V2.pdf", "INTERNSHIP MADE COMPULSORY FOR ALL FINAL YEAR STUDENTS V2", "39"),
  approvalDoc("essential", "Essential Documents", "40_MECHANISM FOR EARNING CREDITS THROUGH SKILL-BASED COURSES.pdf", "MECHANISM FOR EARNING CREDITS THROUGH SKILL-BASED COURSES", "40"),
  approvalDoc("essential", "Essential Documents", "41_Drug  free campus V2.pdf", "Drug free campus V2", "41"),
];
export const aicteDesirableDocuments: AicteDocument[] = [
  approvalDoc("desirable", "Desirable Documents", "01_IMPLEMENTATION OF THE SCHEMES ANNOUNCED BY THE GOVERNMENT OF INDIA.pdf", "IMPLEMENTATION OF THE SCHEMES ANNOUNCED BY THE GOVERNMENT OF INDIA", "01"),
  approvalDoc("desirable", "Desirable Documents", "02_OFFERING OF SKILL DEVELOPMENT COURSES APPROVED BY THE COUNCIL.pdf", "OFFERING OF SKILL DEVELOPMENT COURSES APPROVED BY THE COUNCIL", "02"),
  approvalDoc("desirable", "Desirable Documents", "03_FABRICATION FACILITY LABORATORY (FABLAB).pdf", "FABRICATION FACILITY LABORATORY (FABLAB)", "03"),
  approvalDoc("desirable", "Desirable Documents", "04_INSTALLATION OF GRID-CONNECTED SOLAR ROOFTOPS.pdf", "INSTALLATION OF GRID-CONNECTED SOLAR ROOFTOPS", "04"),
  approvalDoc("desirable", "Desirable Documents", "05_PUBLIC ANNOUNCEMENT SYSTEM.pdf", "PUBLIC ANNOUNCEMENT SYSTEM", "05"),
  approvalDoc("desirable", "Desirable Documents", "06_ERP Software.pdf", "ERP Software", "06"),
  approvalDoc("desirable", "Desirable Documents", "07_GATE Examination.pdf", "GATE Examination", "07"),
  approvalDoc("desirable", "Desirable Documents", "08_Competitions.pdf", "Competitions", "08"),
  approvalDoc("desirable", "Desirable Documents", "09_INTERNSHIP AND PROJECT WORK.pdf", "INTERNSHIP AND PROJECT WORK", "09"),
  approvalDoc("desirable", "Desirable Documents", "10_TRANSPORT FACILITY.pdf", "TRANSPORT FACILITY", "10"),
  approvalDoc("desirable", "Desirable Documents", "11_POSTAL AND BANKING FACILITIES.pdf", "POSTAL AND BANKING FACILITIES", "11"),
  approvalDoc("desirable", "Desirable Documents", "12_AVAILABILITY OF PROJECTORS IN CLASSROOMS.pdf", "AVAILABILITY OF PROJECTORS IN CLASSROOMS", "12"),
  approvalDoc("desirable", "Desirable Documents", "13_AUDITORIUM FACILITY.pdf", "AUDITORIUM FACILITY", "13"),
  approvalDoc("desirable", "Desirable Documents", "14_STAFF QUARTERS FACILITY.pdf", "STAFF QUARTERS FACILITY", "14"),
  approvalDoc("desirable", "Desirable Documents", "15_Display of Courses and Approved Intake.pdf", "Display of Courses and Approved Intake", "15"),
  approvalDoc("desirable", "Desirable Documents", "16_Insurance for Students.pdf", "Insurance for Students", "16"),
  approvalDoc("desirable", "Desirable Documents", "17_ESTABLISHMENT OF INTELLECTUAL PROPERTY RIGHTS.pdf", "ESTABLISHMENT OF INTELLECTUAL PROPERTY RIGHTS", "17"),
  approvalDoc("desirable", "Desirable Documents", "18_IMPLEMENTATION OF UNNAT BHARAT ABHIYAN.pdf", "IMPLEMENTATION OF UNNAT BHARAT ABHIYAN", "18"),
  approvalDoc("desirable", "Desirable Documents", "19_STARTUP AND ENTREPRENEURSHIP POLICY.pdf", "STARTUP AND ENTREPRENEURSHIP POLICY", "19"),
  approvalDoc("desirable", "Desirable Documents", "20_ESTABLISHMENT OF INNOVATION CELL.pdf", "ESTABLISHMENT OF INNOVATION CELL", "20"),
  approvalDoc("desirable", "Desirable Documents", "21_ESTABLISHMENT OF MEDIA CELL.pdf", "ESTABLISHMENT OF MEDIA CELL", "21"),
  approvalDoc("desirable", "Desirable Documents", "22_PARTICIPATION IN NATIONAL INNOVATION RANKING.pdf", "PARTICIPATION IN NATIONAL INNOVATION RANKING", "22"),
  approvalDoc("desirable", "Desirable Documents", "23_PARTICIPATION IN NATIONAL INNOVATION RANKING.pdf", "PARTICIPATION IN NATIONAL INNOVATION RANKING", "23"),
  approvalDoc("desirable", "Desirable Documents", "24_MEASURES FOR CYBERSECURITY.pdf", "MEASURES FOR CYBERSECURITY", "24"),
  approvalDoc("desirable", "Desirable Documents", "25_AVAILABILITY OF QUALITY SANITARY NAPKINS THROUGH.pdf", "AVAILABILITY OF QUALITY SANITARY NAPKINS THROUGH", "25"),
  approvalDoc("desirable", "Desirable Documents", "26_Rain Water Harvesting.pdf", "Rain Water Harvesting", "26"),
  approvalDoc("desirable", "Desirable Documents", "27_Implementation of Skill India Mission.pdf", "Implementation of Skill India Mission", "27"),
  approvalDoc("desirable", "Desirable Documents", "28_Implementation of Examination Reforms.pdf", "Implementation of Examination Reforms", "28"),
  approvalDoc("desirable", "Desirable Documents", "29_PROVISION TO WATCH MOOCs COURSES THROUGH SWAYAM.pdf", "PROVISION TO WATCH MOOCs COURSES THROUGH SWAYAM", "29"),
  approvalDoc("desirable", "Desirable Documents", "30_APPLIED FOR MEMBERSHIP OF NATIONAL DIGITAL LIBRARY OF INDIA (NDLI).pdf", "APPLIED FOR MEMBERSHIP OF NATIONAL DIGITAL LIBRARY OF INDIA (NDLI)", "30"),
  approvalDoc("desirable", "Desirable Documents", "31_IMPLEMENTATION OF STUDENT INDUCTION PROGRAMME.pdf", "IMPLEMENTATION OF STUDENT INDUCTION PROGRAMME", "31"),
  approvalDoc("desirable", "Desirable Documents", "32_FACILITATION OF TEACHERS FOR PEDAGOGICAL TRAINING.pdf", "FACILITATION OF TEACHERS FOR PEDAGOGICAL TRAINING", "32"),
  approvalDoc("desirable", "Desirable Documents", "33_SMART CLASSROOM.pdf", "SMART CLASSROOM", "33"),
  approvalDoc("desirable", "Desirable Documents", "34_Green and Eco-friendly Campus.pdf", "Green and Eco-friendly Campus", "34"),
  approvalDoc("desirable", "Desirable Documents", "35_IMPLEMENTATION OF LIFELONG LEARNING FOR ALL.pdf", "IMPLEMENTATION OF LIFELONG LEARNING FOR ALL", "35"),
  approvalDoc("desirable", "Desirable Documents", "36_IMPLEMENTATION OF DIGITAL PERSONAL DATA PROTECTION (DPDP) ACT, 2023.pdf", "IMPLEMENTATION OF DIGITAL PERSONAL DATA PROTECTION (DPDP) ACT, 2023", "36"),
];
export const aicteOtherDocuments: AicteDocument[] = [
  approvalDoc("other", "Other documents", "1_Affidavit 3 for security deposit -SBIST.pdf", "Affidavit 3 for security deposit -SBIST", "01"),
  approvalDoc("other", "Other documents", "03_R&D Cell.pdf", "R&D Cell", "03"),
  approvalDoc("other", "Other documents", "4_Compliance document.pdf", "Compliance document", "04"),
  approvalDoc("other", "Other documents", "5_Structural stability Certificate after 30 years.pdf", "Structural stability Certificate after 30 years", "05"),
];
export const aicteDocumentGroups: AicteDocumentGroup[] = [
  {
    id: "reports",
    title: "Year-wise EOA & LOA Reports",
    description: "Extension of Approval and Letter of Approval reports.",
    sectionId: "year-wise-reports",
    documents: aicteDocuments,
  },
  {
    id: "essential",
    title: "Essential Documents",
    description: "Compliance documents submitted as essential AICTE requirements.",
    sectionId: "essential-documents",
    documents: aicteEssentialDocuments,
  },
  {
    id: "desirable",
    title: "Desirable Documents",
    description: "Supporting documents submitted as desirable AICTE requirements.",
    sectionId: "desirable-documents",
    documents: aicteDesirableDocuments,
  },
  {
    id: "other",
    title: "Other documents",
    description: "Additional AICTE compliance and supporting records.",
    sectionId: "other-documents",
    documents: aicteOtherDocuments,
  },
];

export const aicteAllDocuments: AicteDocument[] = aicteDocumentGroups.flatMap((group) => group.documents);

export const aicteApprovalPageContent = {
  header: {
    title: "AICTE Approval",
    description:
      "View year-wise AICTE Extension of Approval (EOA) and Letter of Approval (LOA) reports, along with essential, desirable, and other compliance documents for Sree Balaji Institute of Science and Technology.",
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
      "AICTE approval affirms that SBIST meets national standards for curriculum, infrastructure, faculty and academic delivery. Year-wise Extension of Approval (EOA) and Letter of Approval (LOA) reports, together with essential, desirable, and other compliance documents, are published here for transparency.",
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
        description: "Official AICTE PDFs available to view and download on this page.",
        icon: "research" as NavIconName,
      },
    ],
  },
  documents: {
    eyebrow: "Approval Documents",
    title: "AICTE Documents",
    description:
      "Choose a document from the lists to preview it on this site, or download the official PDF.",
  },
  sidebar: {
    title: "Approvals",
    links: [
      { label: "AICTE Overview", href: "/about/approvals/aicte#overview", icon: "about" as NavIconName },
      {
        label: "Year-wise Reports",
        href: "/about/approvals/aicte#year-wise-reports",
        icon: "requirements" as NavIconName,
      },
      {
        label: "Essential Documents",
        href: "/about/approvals/aicte#essential-documents",
        icon: "programs" as NavIconName,
      },
      {
        label: "Desirable Documents",
        href: "/about/approvals/aicte#desirable-documents",
        icon: "library" as NavIconName,
      },
      {
        label: "Other Documents",
        href: "/about/approvals/aicte#other-documents",
        icon: "research" as NavIconName,
      },
      { label: "About Approvals", href: "/about#approvals", icon: "mission" as NavIconName },
      { label: "BIHER Affiliation", href: "/about/approvals/biher", icon: "programs" as NavIconName },
    ],
  },
};
