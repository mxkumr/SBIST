"use client";

import { useState, type FormEvent } from "react";
import { admissionsEnquiry } from "@/lib/admissions-content";

const inputClass =
  "w-full rounded-lg border border-border bg-white px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-primary/40 focus:ring-2 focus:ring-primary/10";

export function AdmissionsEnquiryForm() {
  const { form } = admissionsEnquiry;
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const formEl = event.currentTarget;
    const data = new FormData(formEl);
    setStatus("submitting");
    setError("");

    try {
      const res = await fetch("/api/admissions-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          phone: data.get("phone"),
          email: data.get("email"),
          academicYear: data.get("academicYear"),
          programme: data.get("programme"),
          enquiryType: data.get("enquiryType"),
          message: data.get("message"),
          consent: data.get("consent") === "on",
        }),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        throw new Error(json.error || form.errorMessage);
      }
      setStatus("success");
      formEl.reset();
    } catch {
      setStatus("error");
      setError(form.errorMessage);
    }
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit} noValidate={false}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-foreground">
          Full name *
          <input className={`${inputClass} mt-2`} name="name" type="text" autoComplete="name" required maxLength={120} />
        </label>
        <label className="block text-sm font-semibold text-foreground">
          Mobile number *
          <input className={`${inputClass} mt-2`} name="phone" type="tel" autoComplete="tel" required maxLength={30} />
        </label>
      </div>
      <label className="block text-sm font-semibold text-foreground">
        Email address *
        <input className={`${inputClass} mt-2`} name="email" type="email" autoComplete="email" required maxLength={160} />
      </label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-foreground">
          Academic year *
          <select className={`${inputClass} mt-2`} name="academicYear" required defaultValue={form.academicYear}>
            <option value={form.academicYear}>{form.academicYear}</option>
          </select>
        </label>
        <label className="block text-sm font-semibold text-foreground">
          Programme of interest *
          <select className={`${inputClass} mt-2`} name="programme" required defaultValue="">
            <option value="" disabled>
              Select a programme
            </option>
            {form.programmes.map((programme) => (
              <option key={programme} value={programme}>
                {programme}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="block text-sm font-semibold text-foreground">
        Enquiry type *
        <select className={`${inputClass} mt-2`} name="enquiryType" required defaultValue="">
          <option value="" disabled>
            Select an enquiry type
          </option>
          {form.enquiryTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm font-semibold text-foreground">
        Message
        <textarea className={`${inputClass} mt-2 min-h-32`} name="message" maxLength={2000} />
      </label>
      <label className="flex items-start gap-3 text-sm leading-relaxed text-muted">
        <input className="mt-1 h-4 w-4 shrink-0 accent-primary" name="consent" type="checkbox" required />
        <span>{form.consent}</span>
      </label>
      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "submitting" ? "Sending..." : form.submitLabel}
      </button>
      {status === "success" && (
        <p className="rounded-lg border border-primary/15 bg-primary/5 px-4 py-3 text-sm text-primary" role="status">
          {form.successMessage}
        </p>
      )}
      {status === "error" && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          {error || form.errorMessage}
        </p>
      )}
    </form>
  );
}
