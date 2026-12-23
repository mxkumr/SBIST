"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type PdfDocumentViewerProps = {
  fileUrl: string;
  title: string;
  downloadName: string;
};

export function PdfDocumentViewer({ fileUrl, title, downloadName }: PdfDocumentViewerProps) {
  const [pageNumber, setPageNumber] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isMobile, setIsMobile] = useState(false);
  const loadTimeoutRef = useRef<number | null>(null);
  const viewerSrc = useMemo(() => `${fileUrl}#page=${pageNumber}&view=FitH`, [fileUrl, pageNumber]);

  useEffect(() => {
    let cancelled = false;
    setPageNumber(1);
    setLoading(true);
    setError("");
    if (loadTimeoutRef.current) window.clearTimeout(loadTimeoutRef.current);
    loadTimeoutRef.current = window.setTimeout(() => {
      setLoading(false);
      setError("Preview is taking too long. Please use Open Full PDF or Download PDF.");
    }, 15000);

    fetch(fileUrl, { method: "GET", headers: { Range: "bytes=0-4" } })
      .then((response) => {
        if (cancelled) return;
        const contentType = response.headers.get("content-type") || "";
        if (!response.ok || !contentType.includes("pdf")) {
          if (loadTimeoutRef.current) window.clearTimeout(loadTimeoutRef.current);
          loadTimeoutRef.current = null;
          setLoading(false);
          setError("This document could not be loaded. Please use Open Full PDF or Download PDF.");
        }
      })
      .catch(() => {
        if (cancelled) return;
        if (loadTimeoutRef.current) window.clearTimeout(loadTimeoutRef.current);
        loadTimeoutRef.current = null;
        setLoading(false);
        setError("This document could not be loaded. Please use Open Full PDF or Download PDF.");
      });

    return () => {
      cancelled = true;
      if (loadTimeoutRef.current) window.clearTimeout(loadTimeoutRef.current);
      loadTimeoutRef.current = null;
    };
  }, [fileUrl]);

  useEffect(() => {
    const updateWidth = () => setIsMobile(window.innerWidth < 640);
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const handleLoad = () => {
    if (loadTimeoutRef.current) window.clearTimeout(loadTimeoutRef.current);
    loadTimeoutRef.current = null;
    setLoading(false);
    setError("");
  };

  const goPrev = () => setPageNumber((p) => Math.max(1, p - 1));
  const goNext = () => setPageNumber((p) => p + 1);

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
      <div className="flex flex-col gap-3 border-b border-border bg-surface/70 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">Document preview</p>
          <h3 className="truncate text-sm font-semibold text-foreground sm:text-base">{title}</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href={viewerSrc}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md border border-primary px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-primary transition-colors hover:bg-primary hover:text-white"
          >
            Open Full PDF
          </a>
          <a
            href={fileUrl}
            download={downloadName}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-[#f5c518] px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-[#1a1a1a] transition-colors hover:bg-[#e8b80f]"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3"
              />
            </svg>
            Download PDF
          </a>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-b border-border bg-primary px-4 py-3 text-white sm:px-5">
        <button
          type="button"
          onClick={goPrev}
          disabled={pageNumber <= 1 || loading || Boolean(error)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 transition-colors hover:border-accent/60 hover:text-accent disabled:cursor-not-allowed disabled:opacity-35"
          aria-label="Previous page"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <div className="flex flex-1 flex-col items-center gap-2 sm:flex-row sm:justify-center sm:gap-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
            Page {pageNumber}
          </p>
          <label className="flex items-center gap-2 text-xs text-white/80">
            Jump to
            <input
              type="number"
              min={1}
              value={pageNumber}
              onChange={(e) => setPageNumber(Math.max(1, Number(e.target.value) || 1))}
              className="w-20 rounded-md border border-white/20 bg-white/10 px-2 py-1 text-center text-white outline-none"
              aria-label="PDF page number"
            />
          </label>
        </div>

        <button
          type="button"
          onClick={goNext}
          disabled={loading || Boolean(error)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 transition-colors hover:border-accent/60 hover:text-accent disabled:cursor-not-allowed disabled:opacity-35"
          aria-label="Next page"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <div className="relative flex min-h-[420px] items-start justify-center overflow-x-auto bg-[linear-gradient(180deg,#eef2f5_0%,#f7f5f0_100%)] px-3 py-6 sm:min-h-[560px] sm:px-6">
        {loading && !error && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#eef2f5]/80">
            <p className="text-sm font-medium text-muted">Loading document…</p>
          </div>
        )}

        {error ? (
          <div className="my-16 max-w-md rounded-xl border border-border bg-white px-5 py-8 text-center shadow-sm">
            <p className="text-sm text-muted">{error}</p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              <a
                href={viewerSrc}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark"
              >
                Open Full PDF
              </a>
              <a
                href={fileUrl}
                download={downloadName}
                className="inline-flex items-center gap-2 rounded-md bg-[#f5c518] px-4 py-2.5 text-sm font-semibold text-[#1a1a1a] transition-colors hover:bg-[#e8b80f]"
              >
                Download PDF
              </a>
            </div>
          </div>
        ) : (
          <div className="w-full max-w-5xl overflow-hidden rounded-md border border-border/70 bg-white shadow-[0_12px_40px_rgba(15,39,68,0.12)]">
            {isMobile && (
              <div className="border-b border-border bg-surface/60 px-4 py-3 text-sm text-muted">
                Mobile tip: if the embedded preview feels limited on your device, use <span className="font-semibold text-foreground">Open Full PDF</span> for the best reading experience.
              </div>
            )}
            <iframe
              key={viewerSrc}
              src={viewerSrc}
              title={title}
              onLoad={handleLoad}
              className="h-[65vh] min-h-[420px] w-full bg-white sm:h-[72vh] sm:min-h-[560px]"
            />
          </div>
        )}
      </div>
    </div>
  );
}
