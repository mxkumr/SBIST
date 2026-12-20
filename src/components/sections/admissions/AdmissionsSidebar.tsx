"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavIcon } from "@/components/layout/NavIcons";
import { admissionsSidebar } from "@/lib/admissions-content";

export function AdmissionsSidebar() {
  const pathname = usePathname();

  return (
    <aside className="lg:sticky lg:top-28 lg:self-start">
      <div className="relative overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
        <div className="border-b border-border bg-surface/60 px-6 py-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{admissionsSidebar.title}</p>
          <p className="mt-1.5 text-sm text-muted">{admissionsSidebar.subtitle}</p>
          <div className="mt-3 h-0.5 w-10 rounded-full bg-accent/50" aria-hidden />
        </div>
        <nav aria-label="Admissions navigation">
          <ul className="divide-y divide-border">
            {admissionsSidebar.links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`group flex items-center gap-3 px-5 py-3.5 text-sm font-medium transition-colors ${
                      isActive ? "bg-primary/5 text-primary" : "text-foreground hover:bg-surface hover:text-primary"
                    }`}
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/5 text-primary ring-1 ring-primary/10">
                      <NavIcon name={link.icon} className="h-4 w-4" />
                    </span>
                    <span className="flex-1">{link.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </aside>
  );
}
