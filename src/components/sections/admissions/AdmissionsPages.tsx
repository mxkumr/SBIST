import Link from "next/link";
import { AdmissionsEnquiryForm } from "@/components/sections/admissions/AdmissionsEnquiryForm";
import {
  AdmissionsActions,
  AdmissionsInlineLinks,
  AdmissionsSection,
  AdmissionsTable,
} from "@/components/sections/admissions/AdmissionsUi";
import {
  admissionProgrammes,
  admissionsDownloads,
  admissionsEnquiry,
  admissionsFaqs,
  admissionsFees,
  admissionsHowToApply,
  admissionsOverview,
  admissionsProgrammesPage,
  admissionsYear,
} from "@/lib/admissions-content";

export function AdmissionsOverviewContent() {
  const { intro, pathways, learning, plan, approvals } = admissionsOverview;

  return (
    <>
      <AdmissionsSection eyebrow={intro.eyebrow} title={intro.title}>
        {intro.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <AdmissionsActions actions={intro.actions} />
      </AdmissionsSection>

      <AdmissionsSection eyebrow={pathways.eyebrow} title={pathways.title}>
        <div className="grid gap-4 md:grid-cols-3">
          {pathways.items.map((item) => (
            <article key={item.title} className="rounded-2xl border border-border bg-surface/40 p-5">
              <h3 className="text-xl text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm text-muted">{item.detail}</p>
              <Link
                href={item.href}
                className="mt-4 inline-flex text-sm font-semibold text-primary hover:text-accent"
              >
                {item.label}
              </Link>
            </article>
          ))}
        </div>
      </AdmissionsSection>

      <AdmissionsSection eyebrow={learning.eyebrow} title={learning.title}>
        {learning.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <AdmissionsInlineLinks links={learning.links} />
      </AdmissionsSection>

      <AdmissionsSection eyebrow={plan.eyebrow} title={plan.title}>
        {plan.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <AdmissionsInlineLinks links={plan.links} />
      </AdmissionsSection>

      <AdmissionsSection eyebrow={approvals.eyebrow} title={approvals.title}>
        {approvals.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <AdmissionsActions actions={approvals.actions} />
      </AdmissionsSection>
    </>
  );
}

export function AdmissionsYearContent() {
  const { intro, catalogue, prepare, updates } = admissionsYear;

  return (
    <>
      <AdmissionsSection eyebrow={intro.eyebrow} title={intro.title}>
        {intro.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <AdmissionsActions actions={intro.actions} />
      </AdmissionsSection>

      <AdmissionsSection eyebrow={catalogue.eyebrow} title={catalogue.title}>
        <AdmissionsTable
          caption="Current programme catalogue"
          columns={["Programme", "Duration"]}
          rows={admissionProgrammes.map((programme) => [
            <Link key={programme.href} href={programme.href} className="font-semibold text-primary hover:text-accent">
              {programme.title}
            </Link>,
            programme.duration,
          ])}
        />
        <p>{catalogue.note}</p>
      </AdmissionsSection>

      <AdmissionsSection eyebrow={prepare.eyebrow} title={prepare.title}>
        {prepare.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </AdmissionsSection>

      <AdmissionsSection eyebrow={updates.eyebrow} title={updates.title}>
        {updates.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <AdmissionsInlineLinks links={updates.links} />
      </AdmissionsSection>
    </>
  );
}

export function AdmissionsProgrammesContent() {
  const { intro, eligibility } = admissionsProgrammesPage;

  return (
    <>
      <AdmissionsSection eyebrow={intro.eyebrow} title={intro.title}>
        {intro.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <AdmissionsInlineLinks links={intro.links} />
      </AdmissionsSection>

      <div className="grid gap-4">
        {admissionProgrammes.map((programme) => (
          <article key={programme.href} className="rounded-2xl border border-border bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">{programme.duration}</p>
            <h3 className="mt-2 text-2xl text-foreground">{programme.title}</h3>
            <p className="mt-3 text-base leading-relaxed text-muted">{programme.summary}</p>
            <Link href={programme.href} className="mt-4 inline-flex text-sm font-semibold text-primary hover:text-accent">
              Explore the department
            </Link>
          </article>
        ))}
      </div>

      <AdmissionsActions actions={intro.actions} />

      <AdmissionsSection id={eligibility.id} eyebrow={eligibility.eyebrow} title={eligibility.title}>
        {eligibility.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <AdmissionsActions actions={eligibility.actions} />
      </AdmissionsSection>
    </>
  );
}

export function AdmissionsHowToApplyContent() {
  const { intro, steps, documents, safety } = admissionsHowToApply;

  return (
    <>
      <AdmissionsSection eyebrow={intro.eyebrow} title={intro.title}>
        {intro.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <AdmissionsActions actions={intro.actions} />
      </AdmissionsSection>

      <ol className="space-y-4">
        {steps.map((step) => (
          <li key={step.title} className="rounded-2xl border border-border bg-white p-6 shadow-sm">
            <h3 className="text-xl text-foreground">{step.title}</h3>
            <p className="mt-3 text-base leading-relaxed text-muted">{step.text}</p>
            {step.href && step.linkLabel && (
              <Link href={step.href} className="mt-3 inline-flex text-sm font-semibold text-primary hover:text-accent">
                {step.linkLabel}
              </Link>
            )}
          </li>
        ))}
      </ol>

      <AdmissionsSection id={documents.id} eyebrow={documents.eyebrow} title={documents.title}>
        {documents.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <AdmissionsTable
          caption="Document preparation checklist"
          columns={["Document to keep available"]}
          rows={documents.items.map((item) => [item])}
        />
      </AdmissionsSection>

      <AdmissionsSection eyebrow={safety.eyebrow} title={safety.title}>
        {safety.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <AdmissionsActions actions={safety.actions} />
      </AdmissionsSection>
    </>
  );
}

export function AdmissionsFeesContent() {
  const { intro, sections, actions, external } = admissionsFees;

  return (
    <>
      <AdmissionsSection eyebrow={intro.eyebrow} title={intro.title}>
        {intro.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </AdmissionsSection>

      {sections.map((section) => (
        <AdmissionsSection key={section.title} eyebrow={section.eyebrow} title={section.title}>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </AdmissionsSection>
      ))}

      <AdmissionsActions actions={actions} />

      <AdmissionsSection eyebrow={external.eyebrow} title={external.title}>
        <p>{external.text}</p>
        <a
          href={external.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex text-sm font-semibold text-primary hover:text-accent"
        >
          {external.label}
        </a>
      </AdmissionsSection>
    </>
  );
}

export function AdmissionsDownloadsContent() {
  const { intro, resources, pending } = admissionsDownloads;

  return (
    <>
      <AdmissionsSection eyebrow={intro.eyebrow} title={intro.title}>
        {intro.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <AdmissionsTable
          caption="Resources available now"
          columns={["Resource available now", "Destination"]}
          rows={resources.map((resource) => [
            resource.label,
            <Link key={resource.href} href={resource.href} className="font-semibold text-primary hover:text-accent">
              Open page
            </Link>,
          ])}
        />
      </AdmissionsSection>

      <AdmissionsSection eyebrow={pending.eyebrow} title={pending.title}>
        {pending.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <AdmissionsActions actions={pending.actions} />
      </AdmissionsSection>
    </>
  );
}

export function AdmissionsFaqsContent() {
  const { intro, items } = admissionsFaqs;

  return (
    <>
      <AdmissionsSection eyebrow={intro.eyebrow} title={intro.title}>
        {intro.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </AdmissionsSection>

      <div className="space-y-3">
        {items.map((item) => (
          <details key={item.question} className="group rounded-2xl border border-border bg-white p-5 shadow-sm">
            <summary className="cursor-pointer list-none text-lg font-semibold text-foreground marker:content-none">
              <span className="flex items-start justify-between gap-4">
                {item.question}
                <span className="mt-1 text-accent transition-transform group-open:rotate-45" aria-hidden>
                  +
                </span>
              </span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted">{item.answer}</p>
            {item.links && (
              <div className="mt-3">
                <AdmissionsInlineLinks links={item.links} />
              </div>
            )}
          </details>
        ))}
      </div>
    </>
  );
}

export function AdmissionsEnquiryContent() {
  const { intro, contactRows, form } = admissionsEnquiry;

  return (
    <>
      <AdmissionsSection eyebrow={intro.eyebrow} title={intro.title}>
        {intro.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <AdmissionsTable
          caption="Contact information"
          columns={["Contact information", "Details currently published"]}
          rows={contactRows.map((row) => [
            row.label,
            row.href ? (
              <Link key={row.label} href={row.href} className="font-semibold text-primary hover:text-accent">
                {row.value}
              </Link>
            ) : (
              row.value
            ),
          ])}
        />
      </AdmissionsSection>

      <AdmissionsSection eyebrow={form.eyebrow} title={form.title}>
        <p>{form.description}</p>
        <AdmissionsEnquiryForm />
      </AdmissionsSection>
    </>
  );
}
