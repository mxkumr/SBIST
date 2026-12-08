import type { NavIconName } from "@/lib/navigation";
import { stockImages } from "@/lib/home-content";
import { siteConfig } from "@/lib/navigation";

const collegePhones = ["98400 55185", "91501 35754"] as const;
const admissionPhones = [
  "98400 55185",
  "91501 35754",
  "93613 37218",
  "93613 37267",
  "63856 01883",
] as const;

export const contactPageContent = {
  header: {
    title: "Contact Us",
    description:
      "Reach the College Office or Admission Office at Sree Balaji Institute of Science and Technology, Chromepet, Chennai.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Contact", href: "/contact" },
    ],
    backgroundImage: "/images/main-academic-block.jpg",
  },
  sidebar: {
    title: "Get in Touch",
    links: [
      { label: "Contact Us", href: "/contact", icon: "about" as NavIconName },
      { label: "College Office", href: "/contact#college-office", icon: "mission" as NavIconName },
      { label: "Admission Office", href: "/contact#admission-office", icon: "apply" as NavIconName },
      { label: "Academics", href: "/academics", icon: "programs" as NavIconName },
      { label: "About SBIST", href: "/about", icon: "mission" as NavIconName },
      { label: "Careers", href: "/careers", icon: "faculty" as NavIconName },
    ],
    image: stockImages.students,
  },
  intro: {
    eyebrow: "Contact Information",
    title: "Sree Balaji Institute of Science and Technology",
    description:
      "Whether you need general campus assistance or admission guidance, our College Office and Admission Office teams are ready to help.",
  },
  collegeOffice: {
    id: "college-office",
    eyebrow: "College Office",
    title: "College Office",
    addressLines: [
      "Sree Balaji Institute of Science and Technology",
      "No. 7, Works Road, Chromepet,",
      "Chennai - 600044",
    ],
    addressHref:
      "https://www.google.com/maps?q=Sree+Balaji+Institute+of+Science+and+Technology@12.954555,80.137863",
    phones: [...collegePhones],
    email: "officesbist@gmail.com",
  },
  admissionOffice: {
    id: "admission-office",
    eyebrow: "Admission Office",
    title: "Admission Office",
    programsLabel: "For admission to:",
    programs: [
      "B.Tech courses",
      "Management Sciences (BBA / MBA)",
      "Computer Applications (BCA / MCA)",
    ],
    formNote: "Use the admission enquiry form on this website to submit your application details.",
    phones: [...admissionPhones],
    email: "admissions@sbist.edu.in",
  },
  officeHours: {
    title: "Office Hours",
    items: [
      { day: "Monday - Friday", time: "9:00 AM - 5:00 PM" },
      { day: "Saturday", time: "9:00 AM - 1:00 PM" },
      { day: "Sunday & Public Holidays", time: "Closed" },
    ],
  },
  form: {
    eyebrow: "Get in Touch",
    title: "Get in Touch",
    description:
      "Have a general question or need help from our office? Send us a message and we will respond during office hours.",
    subjects: ["General Enquiry", "Campus Visit", "Academic Programs", "Partnership", "Other"],
    submitLabel: "Send Message",
    successMessage:
      "Thank you for contacting SBIST. We have received your message and will get back to you shortly.",
  },
  map: {
    title: "Find Us on the Map",
    description:
      "SBIST is located on Works Road in Chromepet, Chennai - easily accessible by road and public transport from across the city.",
    embedUrl:
      "https://maps.google.com/maps?q=12.954555,80.137863+(Sree+Balaji+Institute+of+Science+and+Technology)&ll=12.954555,80.137863&z=17&ie=UTF8&output=embed",
    directionsHref:
      "https://www.google.com/maps/dir/?api=1&destination=12.954555,80.137863+(Sree+Balaji+Institute+of+Science+and+Technology)",
    addressDisplay:
      "Sree Balaji Institute of Science and Technology, No. 7, Works Road, Chromepet, Chennai - 600044",
  },
  departments: {
    eyebrow: "Department Contacts",
    title: "Who Should You Contact?",
    items: [
      {
        title: "Admissions Office",
        description: "Applications, eligibility and enrollment support for B.Tech, BBA, MBA, BCA and MCA.",
        href: "#admission-enquiry",
        icon: "apply" as NavIconName,
      },
      {
        title: "College Office",
        description: "General campus enquiries, administration and student services.",
        href: "/contact#college-office",
        icon: "mission" as NavIconName,
      },
      {
        title: "Careers",
        description: "Faculty recruitment and employment enquiries.",
        href: "/careers",
        icon: "faculty" as NavIconName,
      },
    ],
  },
  social: {
    eyebrow: "Connect With Us",
    title: "Follow SBIST on Social Media",
    description:
      "Stay close to campus life - events, announcements and community moments across our official channels.",
  },
  cta: {
    image: stockImages.students,
  },
};

/** Keep site-wide contact details in sync */
export const sbistContact = {
  address: "No. 7, Works Road, Chromepet, Chennai - 600044",
  email: "officesbist@gmail.com",
  instituteName: siteConfig.name,
};
