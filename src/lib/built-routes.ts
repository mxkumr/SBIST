/** Routes with implemented pages - update when new pages are added */
export const BUILT_ROUTES = new Set([
  "/",
  "/about",
  "/about/leadership",
  "/about/approvals/aicte",
  "/about/approvals/biher",
  "/academics",
  "/academics/academic-calendar",
  "/academics/academic-schedule",
  "/academics/regulations",
  "/academics/syllabus",
  "/admissions",
  "/admissions/2027-28",
  "/admissions/programmes",
  "/admissions/how-to-apply",
  "/admissions/fees-financial-assistance",
  "/admissions/downloads",
  "/admissions/faqs",
  "/admissions/enquiry",
  "/departments",
  "/contact",
  "/careers",
  "/campus-life",
  "/sbsb",
  "/sbiol",
  "/under-construction",
  "/site-under-construction",
]);

export function isBuiltRoute(pathname: string): boolean {
  if (BUILT_ROUTES.has(pathname)) return true;
  if (pathname.startsWith("/departments/")) return true;
  return false;
}
