import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import Link from "next/link";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "LLM & Agent Security Lab",
    template: "%s | LLM & Agent Security Lab",
  },
  description:
    "A deterministic lab that runs five OWASP LLM Top 10 attack paths against a retrieval and tool calling agent, with a vulnerable baseline and a hardened pipeline side by side.",
  applicationName: "LLM & Agent Security Lab",
  icons: { icon: "/icon.svg" },
  openGraph: {
    title: "LLM & Agent Security Lab",
    description:
      "Five attack paths against an LLM agent, one gate at a time. Switch between a vulnerable baseline and a hardened pipeline.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "LLM & Agent Security Lab",
    description:
      "Five attack paths against an LLM agent, one gate at a time. Switch between a vulnerable baseline and a hardened pipeline.",
  },
};

const NAV = [
  { href: "#inspector", label: "Inspector" },
  { href: "#gates", label: "The four gates" },
  { href: "#scenarios", label: "Scenarios" },
  { href: "#suite", label: "Test suite" },
];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      style={
        {
          "--font-sans": "var(--font-geist-sans)",
          "--font-mono": "var(--font-geist-mono)",
        } as React.CSSProperties
      }
    >
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[var(--surface-2)] focus:px-4 focus:py-2 focus:text-sm"
        >
          Skip to content
        </a>

        <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--header)] backdrop-blur-xl backdrop-saturate-150">
          <div className="shell flex min-h-[68px] items-center justify-between gap-3 py-2">
            <Link href="/" className="group flex min-w-0 items-center gap-3">
              <span
                aria-hidden
                className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] border border-[var(--line-strong)] bg-[var(--surface)] transition-colors duration-[var(--dur-1)] group-hover:border-[var(--signal)]"
              >
                <svg
                  viewBox="0 0 16 16"
                  className="h-4 w-4 text-[var(--signal)]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M8 1.8 13.4 4v3.8c0 3-2.2 5.2-5.4 6.4-3.2-1.2-5.4-3.4-5.4-6.4V4L8 1.8Z" />
                  <path d="m5.9 8 1.5 1.6 3-3.2" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className="hidden truncate text-[14px] font-medium leading-tight tracking-[-0.01em] lg:block">
                  LLM &amp; Agent Security Lab
                </span>
                <span className="block text-[13.5px] font-medium leading-tight tracking-[-0.01em] lg:hidden">
                  LLM Security Lab
                </span>
                <span className="mt-0.5 hidden font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--fg-subtle)] lg:block">
                  OWASP LLM Top 10 (2025)
                </span>
              </span>
            </Link>

            <nav aria-label="Sections" className="hidden items-center gap-1 lg:flex">
              {NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="inline-flex h-10 items-center rounded-md px-3 text-[13px] text-[var(--fg-muted)] transition-colors duration-[var(--dur-1)] hover:bg-[var(--surface-2)] hover:text-[var(--fg)]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-2">
              <a
                href="https://github.com/dr-winner/llm-agent-security-lab"
                aria-label="Source on GitHub"
                className="inline-flex h-11 items-center gap-2 rounded-[8px] border border-[var(--line-strong)] px-3 text-[12.5px] text-[var(--fg-muted)] transition-colors duration-[var(--dur-1)] hover:border-[color-mix(in_srgb,var(--signal)_50%,transparent)] hover:text-[var(--fg)]"
              >
                <svg viewBox="0 0 16 16" aria-hidden className="h-4 w-4" fill="currentColor">
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.4 7.4 0 0 1 2-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
                </svg>
                <span className="hidden lg:inline">Source</span>
              </a>
              <a
                href="https://duvorrichardwinner.me/work/llm-agent-security-lab"
                className="inline-flex h-11 items-center gap-1.5 rounded-[8px] border border-[color-mix(in_srgb,var(--signal)_40%,transparent)] bg-[var(--signal-soft)] px-3 text-[12.5px] font-medium text-[var(--signal)] transition-colors duration-[var(--dur-1)] hover:border-[var(--signal)]"
              >
                Case study
                <span aria-hidden>↗</span>
              </a>
            </div>
          </div>
        </header>

        {children}

        <footer className="border-t border-[var(--line)]">
          <div className="shell flex flex-col gap-6 py-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[13px] font-medium">LLM &amp; Agent Security Lab</p>
              <p className="mt-2 max-w-[56ch] text-[12.5px] leading-relaxed text-[var(--fg-muted)]">
                Synthetic tenants, invoices and tickets only. No live model is called, no network request leaves the
                page, and the hardened pipeline never prints a retrieved secret or reports a refund as processed.
              </p>
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--fg-subtle)]">
              <a href="https://duvorrichardwinner.me" className="hover:text-[var(--fg)]">
                Portfolio
              </a>
              <a
                href="https://github.com/dr-winner/llm-agent-security-lab"
                className="hover:text-[var(--fg)]"
              >
                GitHub
              </a>
              <a href="#inspector" className="hover:text-[var(--fg)]">
                Inspect
              </a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
