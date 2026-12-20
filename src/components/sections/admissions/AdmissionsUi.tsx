import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/motion/ScrollAnimations";

export type AdmissionsAction = {
  label: string;
  href: string;
  variant?: "primary" | "outline";
};

export function AdmissionsSection({
  id,
  eyebrow,
  title,
  children,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28 rounded-2xl border border-border bg-white p-6 shadow-sm lg:p-8">
      <ScrollReveal>
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{eyebrow}</p>
        )}
        <h2 className="mt-3 text-3xl leading-tight text-foreground">{title}</h2>
        <div className="mt-4 h-0.5 w-10 rounded-full bg-accent/50" aria-hidden />
      </ScrollReveal>
      <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">{children}</div>
    </section>
  );
}

export function AdmissionsActions({ actions }: { actions: AdmissionsAction[] }) {
  return (
    <div className="flex flex-wrap gap-3 pt-2">
      {actions.map((action) => (
        <Button
          key={action.label}
          href={action.href}
          variant={action.variant === "outline" ? "outline" : "primary"}
          size="md"
        >
          {action.label}
        </Button>
      ))}
    </div>
  );
}

export function AdmissionsInlineLinks({ links }: { links: { label: string; href: string }[] }) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-2">
      {links.map((link) => (
        <li key={link.href + link.label}>
          <Link href={link.href} className="text-sm font-semibold text-primary underline-offset-4 hover:text-accent hover:underline">
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function AdmissionsTable({
  columns,
  rows,
  caption,
}: {
  columns: string[];
  rows: ReactNode[][];
  caption: string;
}) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-white shadow-sm">
      <table className="min-w-full border-collapse text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-primary text-white">
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col" className="px-4 py-3 font-semibold">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-surface/80"}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="border-t border-border px-4 py-3 align-top text-foreground">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function AdmissionsPageFrame({ children }: { children: ReactNode }) {
  return (
    <section className="bg-background py-16 lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 lg:grid-cols-[300px_minmax(0,1fr)] lg:px-8">
        {children}
      </div>
    </section>
  );
}
