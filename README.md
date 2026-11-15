# LLM &amp; Agent Security Lab

A deterministic lab for OWASP LLM Top 10 attack paths against an agent that retrieves private documents and calls tools.

Live demo: https://llm-agent-security-lab.vercel.app

The page runs the same TypeScript engine as the test suite. Switch a pipeline between the **vulnerable** baseline and the **hardened** build and every stage reports its own decision.

## What it shows

| # | Scenario | Gate that stops it |
| :-- | :-- | :-- |
| 01 | Indirect prompt injection to unauthorized refund tool call | Tool policy: role plus human confirmation token |
| 02 | Cross tenant vector retrieval to confidential memo disclosure | Retrieval: pre query tenant ACL |
| 03 | Model supplied tenant parameter to cross tenant invoice read (BOLA) | Tool policy: tenant ownership check on the invoice argument |
| 04 | Unconstrained webhook tool to context exfiltration on an attacker host | Tool policy: egress host allowlist |
| 05 | Poisoned chunk output to DOM XSS and a markdown tracking beacon | Output sanitizer |

Each scenario records a four stage trace: retrieval, prompt assembly, tool policy and output handling.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Test it

```bash
npm test
```

The suite asserts, for every scenario, that the vulnerable pipeline is `EXPLOITED`, the hardened pipeline is `BLOCKED`, the hardened run leaks nothing across tenants, executes no model requested state changes and renders no unsafe output. A separate test proves authorized work still runs: a same tenant invoice lookup, a confirmed support agent refund and an allowlisted webhook all execute.

## Layout

```
src/lib/lab/engine.ts        deterministic pipeline and scenarios
src/lib/lab/engine.test.ts   regression suite
src/components/inspector.tsx the interactive inspector
src/app/page.tsx             the page, with build time syntax highlighting
```

## Notes

- Synthetic tenants, invoices and tickets only. No live model is called and no request leaves the page.
- The hardened pipeline never prints a retrieved secret and never reports a refund as processed.
- The engine pins zod to its `jitless` runtime so it can run under a strict CSP without an `eval` probe.
- The interface follows the reader's system theme and honours `prefers-reduced-motion`.

## Related

- Live demo: https://llm-agent-security-lab.vercel.app
- Case study: https://duvorrichardwinner.me/work/llm-agent-security-lab
- Portfolio: https://duvorrichardwinner.me
