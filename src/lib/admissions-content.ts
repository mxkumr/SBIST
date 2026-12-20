import type { NavIconName } from "@/lib/navigation";
import { siteConfig } from "@/lib/navigation";

export const admissionsHeaderImage = "/images/classroom1.jpg";

export const admissionsSidebar = {
  title: "Admissions",
  subtitle: "Plan your undergraduate admission",
  links: [
    { label: "Admissions Overview", href: "/admissions", icon: "about" as NavIconName },
    { label: "Admissions 2027-28", href: "/admissions/2027-28", icon: "events" as NavIconName },
    { label: "Programmes and Eligibility", href: "/admissions/programmes", icon: "programs" as NavIconName },
    { label: "How to Apply", href: "/admissions/how-to-apply", icon: "apply" as NavIconName },
    {
      label: "Fees and Financial Assistance",
      href: "/admissions/fees-financial-assistance",
      icon: "tuition" as NavIconName,
    },
    { label: "Brochure and Downloads", href: "/admissions/downloads", icon: "library" as NavIconName },
    { label: "Frequently Asked Questions", href: "/admissions/faqs", icon: "faq" as NavIconName },
    { label: "Admission Enquiry", href: "/admissions/enquiry", icon: "requirements" as NavIconName },
  ],
};

export const admissionProgrammes = [
  {
    title: "B.Tech - Computer Science Engineering",
    duration: "4 years",
    summary:
      "Programming, algorithms, computing systems and software development. Explore the department to learn more about the academic pathway.",
    href: "/departments/computer-science",
    group: "engineering" as const,
  },
  {
    title: "B.Tech - Information and Communication Technology",
    duration: "4 years",
    summary:
      "Computing, data communication, networks and information systems. Explore the department to learn more about the academic pathway.",
    href: "/departments/information-and-communication-technology",
    group: "engineering" as const,
  },
  {
    title: "B.Tech - Electronics and Communication Engineering",
    duration: "4 years",
    summary:
      "Electronic devices, circuits, communication and embedded systems. Explore the department to learn more about the academic pathway.",
    href: "/departments/electronics-and-communication-engineering",
    group: "engineering" as const,
  },
  {
    title: "B.Tech - Civil Engineering",
    duration: "4 years",
    summary:
      "Structural systems, construction, infrastructure and the built environment. Explore the department to learn more about the academic pathway.",
    href: "/departments/civil-engineering",
    group: "engineering" as const,
  },
  {
    title: "B.Tech - Mechanical Engineering",
    duration: "4 years",
    summary:
      "Mechanics, engineering design, manufacturing and thermal systems. Explore the department to learn more about the academic pathway.",
    href: "/departments/mechanical-engineering",
    group: "engineering" as const,
  },
  {
    title: "B.Tech - Biomedical Engineering",
    duration: "4 years",
    summary:
      "Engineering applications in healthcare, instrumentation and medical technology. Explore the department to learn more about the academic pathway.",
    href: "/departments/biomedical-engineering",
    group: "engineering" as const,
  },
  {
    title: "Bachelor of Business Administration (BBA)",
    duration: "3 years",
    summary:
      "Business operations, management, marketing, finance and entrepreneurship. Explore the department to learn more about the academic pathway.",
    href: "/departments/management",
    group: "management" as const,
  },
  {
    title: "Bachelor of Computer Applications (BCA)",
    duration: "3 years",
    summary:
      "Programming, databases, software applications and computing. Explore the department to learn more about the academic pathway.",
    href: "/departments/computer-applications",
    group: "applications" as const,
  },
];

export const admissionsOverview = {
  header: {
    title: "Admissions",
    description:
      "Undergraduate pathways in engineering, management and computer applications at SBIST, Chromepet, Chennai.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Admissions", href: "/admissions" },
    ],
  },
  intro: {
    eyebrow: "Admissions Overview",
    title: "Build your future at SBIST",
    paragraphs: [
      "Welcome to Sree Balaji Institute of Science and Technology (SBIST), Chromepet, Chennai. Explore undergraduate pathways in engineering, management and computer applications, and discover an academic environment that connects foundational knowledge with practical learning. Whether your interests lie in technology, healthcare engineering, infrastructure or business, our programme catalogue will help you identify a pathway suited to your aspirations.",
    ],
    actions: [
      { label: "Explore Programmes", href: "/admissions/programmes", variant: "primary" as const },
      { label: "Admissions 2027-28", href: "/admissions/2027-28", variant: "outline" as const },
      { label: "Enquire Now", href: "/admissions/enquiry", variant: "outline" as const },
    ],
  },
  pathways: {
    eyebrow: "Choose a pathway",
    title: "Find your academic pathway",
    items: [
      {
        title: "Engineering and Technology",
        detail: "Six B.Tech disciplines. 4 years",
        href: "/departments",
        label: "Explore engineering programmes",
      },
      {
        title: "Computer Applications",
        detail: "Bachelor of Computer Applications. 3 years",
        href: "/departments/computer-applications",
        label: "Explore BCA",
      },
      {
        title: "Management",
        detail: "Bachelor of Business Administration. 3 years",
        href: "/departments/management",
        label: "Explore BBA",
      },
    ],
  },
  learning: {
    eyebrow: "Campus learning",
    title: "Learning at SBIST",
    paragraphs: [
      "Develop your understanding through classroom instruction, laboratory work and academic projects. Explore the institute's departments, learning facilities, library, student activities and career guidance resources to understand the opportunities available beyond your chosen programme.",
    ],
    links: [
      { label: "Departments", href: "/departments" },
      { label: "Academics", href: "/academics" },
      { label: "Campus Life", href: "/campus-life" },
      { label: "SBSB", href: "/sbsb" },
      { label: "Careers", href: "/careers" },
    ],
  },
  plan: {
    eyebrow: "Next steps",
    title: "Plan your admission",
    paragraphs: [
      "Start by exploring the programme catalogue. Review the admission information for your intended academic year, prepare your academic records and contact the admissions team if you need guidance about eligibility, fees or the application process.",
    ],
    links: [
      { label: "Programme catalogue", href: "/admissions/programmes" },
      { label: "Admissions 2027-28", href: "/admissions/2027-28" },
      { label: "Admission enquiry", href: "/admissions/enquiry" },
    ],
  },
  approvals: {
    eyebrow: "Approvals",
    title: "Institutional approvals",
    paragraphs: [
      "SBIST is an institution associated with Bharath Institute of Higher Education and Research (BIHER), Chennai. The institute's published approval and affiliation records are accessible through the About section. Refer to the relevant approval documents for further information.",
    ],
    actions: [
      { label: "View AICTE Approval", href: "/about/approvals/aicte", variant: "primary" as const },
      { label: "View BIHER Affiliation", href: "/about/approvals/biher", variant: "outline" as const },
      { label: "Explore Campus Life", href: "/campus-life", variant: "outline" as const },
      { label: "Contact Us", href: "/contact", variant: "outline" as const },
    ],
  },
  cta: {
    title: "Need guidance before you apply?",
    description:
      "Share your programme interest with the admissions team. An enquiry is a request for information and does not confirm admission.",
    primaryLabel: "Enquire Now",
    primaryHref: "/admissions/enquiry",
    secondaryLabel: "Explore Programmes",
    secondaryHref: "/admissions/programmes",
  },
};

export const admissionsYear = {
  header: {
    title: "Admissions 2027-28",
    description:
      "Undergraduate admission information for the 2027-28 academic year at SBIST, Chromepet.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Admissions", href: "/admissions" },
      { label: "Admissions 2027-28", href: "/admissions/2027-28" },
    ],
  },
  intro: {
    eyebrow: "Academic year",
    title: "Start your undergraduate journey in 2027-28",
    paragraphs: [
      "Planning to join Sree Balaji Institute of Science and Technology in the 2027-28 academic year? Explore our undergraduate programmes, compare your academic interests and prepare for the next stage of your education at our Chromepet campus.",
      "The 2027-28 admission notification, application schedule, programme availability, selection requirements and fees will be published after institutional approval. Until then, prospective students and parents can contact the institute for guidance and explore the current academic catalogue.",
    ],
    actions: [
      { label: "Explore Programmes", href: "/admissions/programmes", variant: "primary" as const },
      { label: "Register an Admission Enquiry", href: "/admissions/enquiry", variant: "outline" as const },
    ],
  },
  catalogue: {
    eyebrow: "Current catalogue",
    title: "Current programme catalogue",
    note: "The above catalogue describes the programmes currently displayed on the SBIST website. Availability for the 2027-28 admission cycle is subject to the approved annual admission notification.",
  },
  prepare: {
    eyebrow: "Preparation",
    title: "Prepare for the application cycle",
    paragraphs: [
      "Keep your secondary and higher secondary academic records accessible. Identify your preferred programme and alternative choices. If you are awaiting examination results or have a diploma or another qualification, seek guidance on the applicable admission route before submitting an application.",
    ],
  },
  updates: {
    eyebrow: "Announcements",
    title: "Important updates",
    paragraphs: [
      "Check this page for the official application opening and closing dates, selection or counselling instructions, document verification, fee payment and enrolment schedule. Contact the institute if you need assistance in the meantime.",
    ],
    links: [
      { label: "Admission enquiry", href: "/admissions/enquiry" },
      { label: "How to apply", href: "/admissions/how-to-apply" },
      { label: "Contact", href: "/contact" },
    ],
  },
  cta: {
    title: "Have a question about 2027-28?",
    description: "Contact the admissions team for guidance while the annual notification is being prepared.",
    primaryLabel: "Register an Admission Enquiry",
    primaryHref: "/admissions/enquiry",
    secondaryLabel: "Explore Programmes",
    secondaryHref: "/admissions/programmes",
  },
};

export const admissionsProgrammesPage = {
  header: {
    title: "Programmes and Eligibility",
    description: "Explore SBIST undergraduate programmes and check what to review before you apply.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Admissions", href: "/admissions" },
      { label: "Programmes and Eligibility", href: "/admissions/programmes" },
    ],
  },
  intro: {
    eyebrow: "Programme catalogue",
    title: "Choose a programme that matches your interests",
    paragraphs: [
      "Explore the academic pathways at SBIST. The programme summaries below introduce each discipline; visit the corresponding department for curriculum information, learning resources and academic activities.",
      "Programme titles and duration follow the current published catalogue. Refer to Admissions 2027-28 for the final approved annual availability and eligibility.",
    ],
    links: [
      { label: "Admissions 2027-28", href: "/admissions/2027-28" },
      { label: "Academics", href: "/academics" },
      { label: "Syllabus", href: "/academics/syllabus" },
    ],
    actions: [
      { label: "Check Eligibility", href: "/admissions/programmes#eligibility", variant: "primary" as const },
      { label: "Ask About a Programme", href: "/admissions/enquiry", variant: "outline" as const },
    ],
  },
  eligibility: {
    id: "eligibility",
    eyebrow: "Eligibility",
    title: "Check your eligibility before applying",
    paragraphs: [
      "Admission requirements depend on the chosen programme and the applicable academic-year regulations. Applicants should review the qualifying examination, required subjects, minimum marks, equivalence rules and selection requirements before applying. Students with alternative qualifications should contact the institute for individual guidance.",
      "The official SBIST eligibility criteria for 2027-28 will be displayed here once approved. Applicants may contact the admissions office for clarification of their qualifying examination and subject combination.",
    ],
    actions: [
      { label: "Contact Admissions", href: "/admissions/enquiry", variant: "primary" as const },
      { label: "View Admissions 2027-28", href: "/admissions/2027-28", variant: "outline" as const },
    ],
  },
  cta: {
    title: "Unsure which programme fits?",
    description: "Ask the admissions team about programme options while you review the department pages.",
    primaryLabel: "Ask About a Programme",
    primaryHref: "/admissions/enquiry",
    secondaryLabel: "View Departments",
    secondaryHref: "/departments",
  },
};

export const admissionsHowToApply = {
  header: {
    title: "How to Apply",
    description: "Prepare for admission, understand each step and keep your documents organised.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Admissions", href: "/admissions" },
      { label: "How to Apply", href: "/admissions/how-to-apply" },
    ],
  },
  intro: {
    eyebrow: "Admission procedure",
    title: "Your admission journey",
    paragraphs: [
      "The following guidance will help you prepare for admission. The formal submission, selection and enrolment steps must follow the official instructions issued for your chosen programme and academic year.",
      "The official application form and submission method will be published with the 2027-28 admission notification. Until then, use the admission enquiry if you need guidance.",
    ],
    actions: [
      { label: "Application form", href: "/admissions/2027-28", variant: "primary" as const },
      { label: "Enquire Now", href: "/admissions/enquiry", variant: "outline" as const },
      { label: "View Admission Updates", href: "/admissions/2027-28", variant: "outline" as const },
    ],
  },
  steps: [
    {
      title: "Step 1. Explore programmes",
      text: "Review the programme catalogue and identify the course that best matches your academic interests.",
      href: "/admissions/programmes",
      linkLabel: "Open the programme catalogue",
    },
    {
      title: "Step 2. Confirm eligibility",
      text: "Check the prescribed qualifications, subject requirements and any selection criteria. Contact the admissions team if your qualification needs clarification.",
      href: "/admissions/programmes#eligibility",
      linkLabel: "Check eligibility guidance",
    },
    {
      title: "Step 3. Prepare your information",
      text: "Keep your academic records, contact information and any documents required by the official application checklist available.",
      href: "/admissions/how-to-apply#documents",
      linkLabel: "View the preparation checklist",
    },
    {
      title: "Step 4. Submit your application",
      text: "Once applications are officially open, use the designated application method. Complete all mandatory fields and follow the approved instructions for any application fee.",
    },
    {
      title: "Step 5. Follow selection and verification instructions",
      text: "Review official communications about applicable selection, counselling, document verification or admission offers. Respond within the stated deadlines.",
      href: "/admissions/2027-28",
      linkLabel: "View admission updates",
    },
    {
      title: "Step 6. Complete enrolment",
      text: "After receiving official admission instructions, follow the approved fee payment and verification process. Retain receipts and enrolment confirmation.",
      href: "/admissions/fees-financial-assistance",
      linkLabel: "Read fee and payment guidance",
    },
    {
      title: "Final Step. Before you submit",
      text: "Check that your name matches your academic records, that your mobile number and email address are accurate and that you have selected the intended programme and campus. An enquiry or application does not constitute an admission offer or reserve a seat.",
    },
  ],
  documents: {
    id: "documents",
    eyebrow: "Preparation checklist",
    title: "Get your documents ready",
    paragraphs: [
      "Applicants are encouraged to keep their educational records organised before the application period begins. The list below is a preparation guide, not the final compulsory document list. The authorised admissions office will specify which documents, originals and copies are required for your programme and applicant category.",
    ],
    items: [
      "Class 10 marksheet/certificate",
      "Class 12 marksheet/certificate",
      "Diploma or other qualifying records",
      "Transfer certificate / migration certificate",
      "Recent photograph and permitted identity proof",
      "Community, income or disability certificate",
      "Equivalence or eligibility certificate",
      "Admission offer and payment receipt",
    ],
  },
  safety: {
    eyebrow: "Document safety",
    title: "Document safety",
    paragraphs: [
      "Submit personal records only through an authorised admission channel. Do not attach sensitive documents to a general enquiry, send original certificates to unknown intermediaries or share banking credentials. Follow instructions on document format, verification and return of originals.",
    ],
    actions: [
      { label: "Ask About Documents", href: "/admissions/enquiry", variant: "primary" as const },
      { label: "View Admission Updates", href: "/admissions/2027-28", variant: "outline" as const },
    ],
  },
  cta: {
    title: "Questions about the application process?",
    description: "Send an admission enquiry. Do not attach marksheets or identity documents to the enquiry form.",
    primaryLabel: "Enquire Now",
    primaryHref: "/admissions/enquiry",
    secondaryLabel: "View Admission Updates",
    secondaryHref: "/admissions/2027-28",
  },
};

export const admissionsFees = {
  header: {
    title: "Fees and Financial Assistance",
    description: "Plan education costs, scholarships, loans, payments and refunds with the admissions office.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Admissions", href: "/admissions" },
      { label: "Fees and Financial Assistance", href: "/admissions/fees-financial-assistance" },
    ],
  },
  intro: {
    eyebrow: "Fee guidance",
    title: "Plan the cost of your education",
    paragraphs: [
      "Before accepting admission, review the fee schedule for your programme and academic year. Confirm the applicable tuition fee, mandatory institutional charges, examination or university-related charges, any refundable deposit, optional services and the payment schedule. The official fee notification will specify the applicable amounts and payment conditions.",
      "The approved SBIST 2027-28 fee schedule will be published when available. For current guidance, contact the institute directly. Do not make payments using unofficial links or personal accounts.",
    ],
  },
  sections: [
    {
      eyebrow: "Support",
      title: "Scholarships and financial assistance",
      paragraphs: [
        "Students seeking financial support may enquire about applicable institutional scholarships or external schemes. Eligibility, award value, application deadlines and renewal conditions depend on the scheme and its approval. Financial assistance is not automatic and should not be treated as a confirmed fee concession until formally awarded.",
      ],
    },
    {
      eyebrow: "Loans",
      title: "Education loans",
      paragraphs: [
        "Students may approach a bank or other authorised lender to understand education-loan options. Ask the institution whether the required admission or fee documents can be issued for a loan application. The lending institution determines eligibility, interest, repayment and approval.",
      ],
    },
    {
      eyebrow: "Payments",
      title: "Fee payments and refunds",
      paragraphs: [
        "Use only the authorised payment channel communicated by the institution. Retain your payment receipt and admission confirmation. Before making payment, read the applicable refund and withdrawal policy and clarify any questions with the admissions office.",
      ],
    },
  ],
  actions: [
    { label: "Enquire About Fees", href: "/admissions/enquiry", variant: "primary" as const },
    { label: "Ask About Financial Assistance", href: "/admissions/enquiry", variant: "outline" as const },
  ],
  external: {
    eyebrow: "External information",
    title: "Useful external information",
    text: "National Scholarship Portal: check scheme-specific eligibility and deadlines. This link does not imply that SBIST or every applicant is eligible for any particular scheme.",
    href: "https://scholarships.gov.in/",
    label: "Open the National Scholarship Portal",
  },
  cta: {
    title: "Need help understanding fees?",
    description: "Contact the admissions office before making any payment.",
    primaryLabel: "Enquire About Fees",
    primaryHref: "/admissions/enquiry",
    secondaryLabel: "Contact Us",
    secondaryHref: "/contact",
  },
};

export const admissionsDownloads = {
  header: {
    title: "Brochure and Downloads",
    description: "Official SBIST resources for programmes, departments, approvals and admissions guidance.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Admissions", href: "/admissions" },
      { label: "Brochure and Downloads", href: "/admissions/downloads" },
    ],
  },
  intro: {
    eyebrow: "Resource centre",
    title: "Admission information and resources",
    paragraphs: [
      "Use the official resources on this page to learn about SBIST, prepare for admission and review information relevant to your chosen programme. Annual documents should always be checked against the intended admission year.",
    ],
  },
  resources: [
    { label: "Current academic programme catalogue", href: "/academics" },
    { label: "Department information", href: "/departments" },
    { label: "AICTE approval records", href: "/about/approvals/aicte" },
    { label: "BIHER affiliation records", href: "/about/approvals/biher" },
    { label: "Online learning information", href: "/sbiol" },
    { label: "Office contact details", href: "/contact" },
  ],
  pending: {
    eyebrow: "Annual documents",
    title: "Admissions 2027-28 documents",
    paragraphs: [
      "The official admission notification, brochure, programme-wise eligibility, fee schedule and document instructions will be made available once approved. Use the current programme catalogue and contact the institute if you require guidance before the annual documents are released.",
    ],
    actions: [
      { label: "View Programme Catalogue", href: "/admissions/programmes", variant: "primary" as const },
      { label: "Contact Admissions", href: "/admissions/enquiry", variant: "outline" as const },
    ],
  },
  cta: {
    title: "Looking for the current catalogue?",
    description: "Browse programmes now, and check back for the approved 2027-28 admission documents.",
    primaryLabel: "View Programme Catalogue",
    primaryHref: "/admissions/programmes",
    secondaryLabel: "Admissions 2027-28",
    secondaryHref: "/admissions/2027-28",
  },
};

export const admissionsFaqs = {
  header: {
    title: "Frequently Asked Questions",
    description: "Answers about programmes, eligibility, fees, documents and how to contact SBIST.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Admissions", href: "/admissions" },
      { label: "Frequently Asked Questions", href: "/admissions/faqs" },
    ],
  },
  intro: {
    eyebrow: "Admissions FAQ",
    title: "Questions students and parents ask",
    paragraphs: [
      "These answers follow the information currently published on the SBIST website. The annual admission notification will confirm 2027-28 availability, eligibility, fees and application dates.",
    ],
  },
  items: [
    {
      question: "What programmes does SBIST offer?",
      answer:
        "The current academic catalogue lists six B.Tech disciplines, BBA and BCA. The annual admission page will confirm availability for 2027-28.",
      links: [
        { label: "Programmes and Eligibility", href: "/admissions/programmes" },
        { label: "Admissions 2027-28", href: "/admissions/2027-28" },
      ],
    },
    {
      question: "How long are the programmes?",
      answer:
        "The current catalogue lists B.Tech as four years, BBA and BCA as three years. The approved annual programme regulations govern the final duration.",
      links: [{ label: "Programme catalogue", href: "/admissions/programmes" }],
    },
    {
      question: "Where is the campus located?",
      answer: "No. 7, Works Road, Chromepet, Chennai - 600 044.",
      links: [{ label: "Contact", href: "/contact" }],
    },
    {
      question: "When can I apply for 2027-28?",
      answer:
        "Please check the annual admission page for the official opening and closing dates. You can enquire before applications open.",
      links: [
        { label: "Admissions 2027-28", href: "/admissions/2027-28" },
        { label: "Admission enquiry", href: "/admissions/enquiry" },
      ],
    },
    {
      question: "How can I check whether I am eligible?",
      answer:
        "Review the official programme-specific requirements once announced. Contact the institute if you have a different subject combination or qualification.",
      links: [{ label: "Eligibility guidance", href: "/admissions/programmes#eligibility" }],
    },
    {
      question: "Is an entrance examination compulsory?",
      answer:
        "The applicable selection process will be specified in the official instructions for the programme. Do not assume that the same examination applies to every programme.",
      links: [{ label: "How to apply", href: "/admissions/how-to-apply" }],
    },
    {
      question: "Can I apply while waiting for Class 12 results?",
      answer:
        "Ask Admissions whether the approved process accepts result-awaited applications and what evidence is required.",
      links: [{ label: "Ask Admissions", href: "/admissions/enquiry" }],
    },
    {
      question: "Can diploma holders apply for lateral entry?",
      answer:
        "Contact Admissions to confirm whether lateral entry is available for the programme and year. The institute has not yet published a verified 2027-28 lateral-entry route.",
      links: [{ label: "Contact Admissions", href: "/admissions/enquiry" }],
    },
    {
      question: "Can I change my programme preference?",
      answer:
        "Ask the admissions team about the applicable rules and deadlines before or after submitting an application.",
      links: [{ label: "Admission enquiry", href: "/admissions/enquiry" }],
    },
    {
      question: "What are the tuition fees?",
      answer:
        "The official fee schedule for 2027-28 will be made available after approval. Contact the institute for fee-related guidance.",
      links: [{ label: "Fees and financial assistance", href: "/admissions/fees-financial-assistance" }],
    },
    {
      question: "Are scholarships available?",
      answer:
        "Contact the admissions office regarding applicable schemes, eligibility and award conditions. No award is guaranteed.",
      links: [{ label: "Ask about financial assistance", href: "/admissions/enquiry" }],
    },
    {
      question: "Can I apply for an education loan?",
      answer:
        "You may approach an authorised lender. Ask the institute about admission and fee documents required for your loan application.",
      links: [{ label: "Fee and loan guidance", href: "/admissions/fees-financial-assistance" }],
    },
    {
      question: "What documents should I prepare?",
      answer:
        "Keep your academic certificates and relevant supporting records ready. The official document instructions will specify the compulsory documents.",
      links: [{ label: "Document checklist", href: "/admissions/how-to-apply#documents" }],
    },
    {
      question: "Does an enquiry confirm my admission?",
      answer: "No. An enquiry is a request for information. Admission is confirmed only through the authorised process.",
    },
    {
      question: "Can parents visit the campus?",
      answer: "Contact the institute in advance to ask about campus visits and available arrangements.",
      links: [{ label: "Contact", href: "/contact" }],
    },
    {
      question: "Where can I learn about laboratories and campus activities?",
      answer:
        "Visit Academics, Departments, Campus Life and SBSB for information about facilities, student activities and the academic environment.",
      links: [
        { label: "Academics", href: "/academics" },
        { label: "Departments", href: "/departments" },
        { label: "Campus Life", href: "/campus-life" },
        { label: "SBSB", href: "/sbsb" },
      ],
    },
    {
      question: "Does SBIST offer online degrees?",
      answer:
        "For online programme information and the separate enrolment route, visit SBIOL. This admissions section concerns regular campus programmes.",
      links: [{ label: "SBIOL", href: "/sbiol" }],
    },
    {
      question: "Who can I contact for assistance?",
      answer: `Call +91 91501 35754 or +91 98400 55185, or email ${siteConfig.email}. You may also use the official Contact page.`,
      links: [
        { label: "Admission enquiry", href: "/admissions/enquiry" },
        { label: "Contact", href: "/contact" },
      ],
    },
  ],
  cta: {
    title: "Still have a question?",
    description: "Send an admission enquiry or contact the institute during office hours.",
    primaryLabel: "Admission Enquiry",
    primaryHref: "/admissions/enquiry",
    secondaryLabel: "Contact Us",
    secondaryHref: "/contact",
  },
};

export const admissionsEnquiry = {
  header: {
    title: "Admission Enquiry",
    description: "Ask about programmes, eligibility, fees, documents or a campus visit.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Admissions", href: "/admissions" },
      { label: "Admission Enquiry", href: "/admissions/enquiry" },
    ],
  },
  intro: {
    eyebrow: "Contact admissions",
    title: "Let us help you plan your next step",
    paragraphs: [
      "Have a question about programme options, admission eligibility, fees, documents or visiting the campus? Contact Sree Balaji Institute of Science and Technology for guidance. Students and parents are welcome to share their questions through the official contact facility.",
    ],
  },
  contactRows: [
    { label: "Address", value: "No. 7, Works Road, Chromepet, Chennai - 600 044" },
    { label: "Telephone", value: "+91 91501 35754 / +91 98400 55185" },
    { label: "Email", value: siteConfig.email },
    {
      label: "Office hours",
      value: "Monday-Friday: 9 am-5 pm; Saturday: 9 am-1 pm; Sundays and public holidays: closed",
    },
    { label: "Official contact page", value: "Contact SBIST", href: "/contact" },
  ],
  form: {
    eyebrow: "Enquiry form",
    title: "Admission enquiry form",
    description:
      "Tell us how we can assist you. Share your contact details and preferred programme so that the institute can direct your enquiry appropriately.",
    academicYear: "2027-28",
    programmes: [...admissionProgrammes.map((item) => item.title), "Undecided"],
    enquiryTypes: ["Eligibility", "Application", "Fees", "Scholarship", "Campus visit", "Other"],
    consent:
      "I agree that SBIST may use the details provided to respond to my admission enquiry, in accordance with its approved privacy notice. I understand that this enquiry is not an application or an admission confirmation.",
    submitLabel: "Send Admission Enquiry",
    successMessage:
      "Your enquiry has been received. For urgent queries, please contact the institute by telephone.",
    errorMessage: "Your enquiry could not be submitted. Please try again or use the contact details above.",
  },
  cta: {
    title: "Prefer to speak with the office?",
    description: "Call the institute or use the official contact page during office hours.",
    primaryLabel: "Contact Us",
    primaryHref: "/contact",
    secondaryLabel: "Admissions Overview",
    secondaryHref: "/admissions",
  },
};

export type AdmissionsEnquiryPayload = {
  name: string;
  phone: string;
  email: string;
  academicYear: string;
  programme: string;
  enquiryType: string;
  message: string;
};
