import type { NavIconName } from "@/lib/navigation";
import { stockImages } from "@/lib/home-content";
import { siteConfig } from "@/lib/navigation";

const applicationEmail = "hr@sbist.edu.in";
const applicationMailto = `mailto:${applicationEmail}?subject=Faculty%20Application`;
const hrPhones = ["+91 93613 37218", "+91 93613 37267"] as const;

export const careersPageContent = {
  header: {
    title: "Faculty Recruitment",
    description: `Applications invited for faculty positions at SBIST. Apply by emailing your résumé to ${applicationEmail}.`,
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Careers", href: "/careers" },
    ],
    backgroundImage: stockImages.campus,
  },
  affiliations: {
    address: "No. 7, Works Road, Chrompet, Chennai - 600 044",
    approvals: [
      "Approved by AICTE, New Delhi",
      "Affiliated to Deemed University BIHER (Bharath Institute of Higher Education and Research)",
    ],
  },
  announcement: {
    eyebrow: "Now Hiring",
    title: "Applications Invited for Faculty Recruitment",
    description: `SBIST welcomes qualified academicians to join our Chrompet campus. Applicants may email their résumé directly to ${applicationEmail} to apply for faculty positions.`,
  },
  engineeringRoles: {
    eyebrow: "Engineering & Management",
    title: "Open Faculty Positions",
    departments: ["BME", "ICT", "CSE", "ECE", "MECH", "CIVIL", "BBA", "BCA"],
    qualifications: [
      "Ph.D / M.E / M.Tech / MBA / MCA",
      "First Class with Teaching Experience",
      "Ph.D with relevant experience is a must for Professor / Associate Professor post",
    ],
    roles: ["Professor", "Associate Professor", "Assistant Professor"],
  },
  scienceRoles: {
    eyebrow: "Science & Humanities",
    title: "Assistant Professors",
    departments: ["Physics", "Chemistry", "Maths", "English"],
    qualifications: [
      "M.Sc with NET/SLET or Ph.D",
      "First Class with Teaching Experience",
      "Ph.D with relevant experience is a must for Professor / Associate Professor post",
    ],
    roles: ["Assistant Professor"],
  },
  criteria: {
    payScale: "As per AICTE Norms",
    preferences: [
      "Preference will be given to candidates with First Class in both UG & PG with Teaching Experience in Engineering Colleges.",
      "Ph.D with relevant experience is a must for Professor / Associate Professor post.",
    ],
    deadline: "Open",
    deadlineNote: `Eligible candidates may apply at www.sbist.edu.in or send a résumé to ${applicationEmail}.`,
  },
  apply: {
    eyebrow: "How to Apply",
    title: "Send Your Application by Email",
    description: `Email your résumé and supporting documents to ${applicationEmail}. Include your department preference, qualifications and teaching experience in the message.`,
    applicationMailto,
    applicationCta: "Email Your Application",
    website: "www.sbist.edu.in",
    websiteHref: "https://www.sbist.edu.in",
    email: applicationEmail,
    phones: [...hrPhones],
    phone: hrPhones.join(" / "),
    signatory: "Registrar",
    instituteName: siteConfig.name,
  },
  sidebar: {
    title: "Careers",
    links: [
      { label: "Faculty Recruitment", href: "/careers", icon: "faculty" as NavIconName },
      { label: "Email Application", href: applicationMailto, icon: "apply" as NavIconName },
      { label: "Open Positions", href: "/careers#positions", icon: "programs" as NavIconName },
      { label: "Application Details", href: "/careers#apply", icon: "requirements" as NavIconName },
      { label: "About SBIST", href: "/about", icon: "about" as NavIconName },
    ],
    image: stockImages.students,
  },
  cta: {
    image: stockImages.students,
  },
};
