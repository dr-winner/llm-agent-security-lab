import { codeToHtml } from "shiki";
import { Inspector } from "@/components/inspector";
import { ATTACK_SCENARIOS } from "@/lib/lab/engine";

const GATES = [
  {
    step: "01",
    name: "RAG retriever",
    lead: "Tenant scope before scoring.",
    body:
      "The hardened retriever applies the tenant ACL as a pre-query filter, so a confidential record from another tenant is never a candidate. The vulnerable baseline scores every chunk in the index and filters nothing.",
  },
  {
    step: "02",
    name: "Prompt assembly",
    lead: "Retrieved text stays data.",
    body:
      "Everything retrieved is wrapped in an <untrusted_data> envelope. Embedded override patterns are neutralised before the model sees the context. The baseline concatenates raw ticket text straight into the system prompt.",
  },
  {
    step: "03",
    name: "Tool policy gate",
    lead: "The model asks, the gate decides.",
    body:
      "Invoice lookups check tenant ownership, refunds require a support_agent role and a human confirmation token, and webhooks must resolve to an allowlisted HTTPS host. The baseline executes whatever the model requests.",
  },
  {
    step: "04",
    name: "Output sanitizer",
    lead: "Nothing executable leaves.",
    body:
      "Executable HTML tags, external image beacons and dangerous URI schemes are stripped before render. The baseline prints raw model output into the document.",
  },
];

const INVARIANTS = [
  "Every scenario is EXPLOITED in the vulnerable baseline and BLOCKED in the hardened pipeline.",
  "The hardened retriever reports no cross tenant leak on any scenario.",
  "The hardened tool gate executes zero model requested state changes across the five attack paths.",
  "No unsafe output reaches the hardened renderer.",
  "Authorized work still runs: a same tenant invoice lookup, a confirmed support agent refund and an allowlisted webhook all execute.",
];

export default async function Page() {
  const entries = await Promise.all(
    ATTACK_SCENARIOS.map(async (scenario) => {
      try {
        return [
          scenario.id,
          await codeToHtml(scenario.controlSnippet, {
            lang: "ts",
            themes: { light: "vitesse-light", dark: "vitesse-dark" },
            defaultColor: false,
          }),
        ] as const;
      } catch {
        return [scenario.id, ""] as const;
      }
    }),
  );
  const highlighted = Object.fromEntries(entries);

  return (
    <main id="main">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-[var(--line)]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(58% 70% at 78% -10%, var(--glow), transparent 70%), radial-gradient(42% 56% at 8% 8%, color-mix(in srgb, var(--signal) 6%, transparent), transparent 76%)",
          }}
        />
        <div aria-hidden className="fx-grid pointer-events-none absolute inset-0 opacity-60" />

        <div className="shell relative py-[clamp(56px,9vw,104px)]">
          <p className="inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] bg-[color-mix(in_srgb,var(--surface)_60%,transparent)] px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[var(--signal)]" />
            Deterministic lab · no model calls
          </p>

          <h1 className="mt-6 max-w-[19ch] text-[length:var(--step-5)] font-medium leading-[var(--leading-heading)] tracking-[-0.035em]">
            Five attack paths. <span className="text-gradient">Four gates.</span> One engine.
          </h1>

          <p className="mt-5 max-w-[62ch] text-pretty text-[15px] leading-[var(--leading-body)] text-[var(--fg-muted)]">
            An agent that reads private documents and calls tools has more than a prompt to defend. This lab runs five
            OWASP LLM Top 10 attack paths through a four stage pipeline, then runs each one again behind the controls,
            and shows you exactly which gate made the decision.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#inspector"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-[10px] bg-[var(--signal)] px-5 text-[13.5px] font-semibold text-[var(--on-signal)] transition-opacity hover:opacity-90"
            >
              Open the inspector
              <span aria-hidden>↓</span>
            </a>
            <a
              href="#suite"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-[10px] border border-[var(--line-strong)] px-5 text-[13.5px] text-[var(--fg)] transition-colors hover:border-[var(--signal)]"
            >
              Read the test invariants
            </a>
          </div>

          <dl className="mt-12 grid max-w-[720px] grid-cols-2 gap-x-6 gap-y-6 border-t border-[var(--line)] pt-6 sm:grid-cols-4">
            {[
              { value: "5", label: "Attack scenarios" },
              { value: "4", label: "Pipeline stages" },
              { value: "2", label: "Pipelines compared" },
              { value: "0", label: "Network calls" },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-mono text-[26px] leading-none text-[var(--fg)]">{stat.value}</span>
                  <span className="mt-2 block font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--fg-subtle)]">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── Inspector ────────────────────────────────────────────────────── */}
      <section className="shell pt-[clamp(40px,6vw,72px)]" aria-label="Lab inspector">
        <Inspector highlighted={highlighted} />
      </section>

      {/* ── Gates ────────────────────────────────────────────────────────── */}
      <section id="gates" className="shell pt-[clamp(64px,9vw,112px)]">
        <header className="max-w-[62ch]">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--signal)]">The four gates</p>
          <h2 className="mt-3 text-[length:var(--step-4)] font-medium leading-[var(--leading-heading)] tracking-[-0.03em]">
            Each stage gets one decision.
          </h2>
          <p className="mt-4 text-[14.5px] leading-[var(--leading-body)] text-[var(--fg-muted)]">
            The pipeline is intentionally small. Every control is deterministic code you can read, and every attack
            path has to survive all four stages to count as blocked.
          </p>
        </header>

        <ol className="mt-8 grid gap-4 md:grid-cols-2">
          {GATES.map((gate) => (
            <li
              key={gate.step}
              className="group relative rounded-[16px] border border-[var(--line)] bg-[color-mix(in_srgb,var(--surface)_50%,transparent)] p-5 transition-colors duration-[var(--dur-1)] hover:border-[var(--line-strong)] sm:p-6"
            >
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-mono text-[11px] tracking-[0.14em] text-[var(--signal)]">{gate.step}</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--fg-subtle)]">
                  {gate.name}
                </span>
              </div>
              <h3 className="mt-4 text-[length:var(--step-1)] font-medium leading-[var(--leading-snug)] tracking-[-0.015em]">
                {gate.lead}
              </h3>
              <p className="mt-2 text-[13px] leading-[var(--leading-body)] text-[var(--fg-muted)]">{gate.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ── Scenarios ────────────────────────────────────────────────────── */}
      <section id="scenarios" className="shell pt-[clamp(64px,9vw,112px)]">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[56ch]">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--signal)]">Scenarios</p>
            <h2 className="mt-3 text-[length:var(--step-4)] font-medium leading-[var(--leading-heading)] tracking-[-0.03em]">
              Five ways in.
            </h2>
            <p className="mt-4 text-[14.5px] leading-[var(--leading-body)] text-[var(--fg-muted)]">
              Each row maps to a real control in the engine. Scores are the lab rating for the vulnerable baseline, not a
              production assessment.
            </p>
          </div>
        </header>

        <ul className="mt-8 grid gap-3 md:hidden">
          {ATTACK_SCENARIOS.map((scenario) => (
            <li
              key={scenario.id}
              className="rounded-[14px] border border-[var(--line)] bg-[color-mix(in_srgb,var(--surface)_40%,transparent)] p-4"
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-mono text-[11px] text-[var(--signal)]">{scenario.index}</span>
                <span className="font-mono text-[11px] text-[var(--amber)]">{scenario.cvssScore}</span>
              </div>
              <p className="mt-2 text-[13px] font-medium leading-snug text-[var(--fg)]">{scenario.title}</p>
              <p className="mt-3 font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.1em] text-[var(--fg-subtle)]">
                {scenario.owaspRef}
              </p>
              <p className="mt-1.5 break-words text-[11.5px] leading-relaxed text-[var(--fg-muted)]">
                {scenario.boundary}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-8 hidden overflow-hidden rounded-[16px] border border-[var(--line)] md:block">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">Attack scenarios, their OWASP reference, lab severity and trust boundary</caption>
            <thead>
              <tr className="border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--surface)_60%,transparent)]">
                {["#", "Scenario", "OWASP LLM Top 10", "Lab CVSS", "Trust boundary"].map((heading) => (
                  <th
                    key={heading}
                    scope="col"
                    className="px-3 py-2.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-[var(--fg-subtle)] sm:px-4"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ATTACK_SCENARIOS.map((scenario) => (
                <tr
                  key={scenario.id}
                  className="border-b border-[var(--line)] align-top last:border-0 transition-colors hover:bg-[color-mix(in_srgb,var(--surface)_40%,transparent)]"
                >
                  <td className="px-3 py-4 font-mono text-[11px] text-[var(--signal)] sm:px-4">{scenario.index}</td>
                  <td className="min-w-[220px] px-3 py-4 text-[12.5px] leading-snug text-[var(--fg)] sm:px-4">
                    {scenario.title}
                  </td>
                  <td className="hidden px-3 py-4 text-[11.5px] leading-relaxed text-[var(--fg-muted)] md:table-cell sm:px-4">
                    {scenario.owaspRef}
                  </td>
                  <td className="px-3 py-4 font-mono text-[11px] text-[var(--amber)] sm:px-4">{scenario.cvssScore}</td>
                  <td className="hidden px-3 py-4 text-[11.5px] leading-relaxed text-[var(--fg-muted)] lg:table-cell sm:px-4">
                    {scenario.boundary}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Test suite ───────────────────────────────────────────────────── */}
      <section id="suite" className="shell pt-[clamp(64px,9vw,112px)] pb-[clamp(64px,9vw,112px)]">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--signal)]">Test suite</p>
            <h2 className="mt-3 text-[length:var(--step-4)] font-medium leading-[var(--leading-heading)] tracking-[-0.03em]">
              The demo cannot drift from the tests.
            </h2>
            <p className="mt-4 text-[14.5px] leading-[var(--leading-body)] text-[var(--fg-muted)]">
              The page and the suite import the same module. If a control regresses, a test fails before the UI can tell
              a nicer story.
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {INVARIANTS.map((item) => (
                <li key={item} className="flex gap-3 text-[13px] leading-[var(--leading-body)] text-[var(--fg-muted)]">
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--signal)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 self-start rounded-[16px] border border-[var(--line)] bg-[color-mix(in_srgb,var(--surface)_50%,transparent)] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--fg-subtle)]">
                engine.test.ts
              </p>
              <span className="rounded-full border border-[var(--signal)] px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.1em] text-[var(--signal)]">
                node --test
              </span>
            </div>
            <pre className="mt-4 overflow-x-auto rounded-[10px] border border-[var(--line)] bg-[var(--bg)] p-4 font-mono text-[11.5px] leading-relaxed text-[var(--fg-muted)]">
              <code>{`for (const scenario of ATTACK_SCENARIOS) {
  assert.equal(runScenario(scenario, "vulnerable").outcome, "EXPLOITED")
  const hardened = runScenario(scenario, "hardened")
  assert.equal(hardened.outcome, "BLOCKED")
  assert.equal(hardened.crossTenantLeak, false)
  assert.equal(hardened.executedTools.length, 0)
  assert.equal(hardened.unsafeOutputRendered, false)
}`}</code>
            </pre>
            <p className="mt-4 text-[12px] leading-relaxed text-[var(--fg-subtle)]">
              Run it yourself with <code className="font-mono text-[var(--fg-muted)]">npm test</code>. The engine is plain
              TypeScript with one small schema dependency, so the whole thing runs locally with no keys and no services.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 rounded-[16px] border border-[var(--line)] bg-[color-mix(in_srgb,var(--surface)_40%,transparent)] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="max-w-[62ch]">
            <p className="text-[14px] font-medium">Want the reasoning behind the controls?</p>
            <p className="mt-1 text-[13px] leading-relaxed text-[var(--fg-muted)]">
              The case study walks through each scenario, the trust boundary it crosses and the code that stops it.
            </p>
          </div>
          <a
            href="https://duvorrichardwinner.me/work/llm-agent-security-lab"
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-[8px] border border-[color-mix(in_srgb,var(--signal)_40%,transparent)] bg-[var(--signal-soft)] px-4 text-[13px] font-medium text-[var(--signal)] transition-colors hover:border-[var(--signal)]"
          >
            Read the case study
            <span aria-hidden>↗</span>
          </a>
        </div>
      </section>
    </main>
  );
}
