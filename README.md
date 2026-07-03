# SimuLend + Qist — Demo MVP

A complete frontend demo of **SimuLend** (financial-awareness credit scoring through interactive
scenarios), **Rased / راصد** (consistency & behavioural monitoring) and **Qist** (a Shapley-value
fairness engine that splits deal value between Bank, Client and Investor).

Built for a hackathon demo: everything runs in the browser with mock data — no backend, no
database, no real credentials.

---

## Stack

- **React 19 + TypeScript** (strict), **Vite 7**
- **Tailwind CSS v4** via `@tailwindcss/vite`
- **lucide-react** icons
- **Vitest + React Testing Library + jest-dom** (jsdom environment)
- Font: **DM Sans**, weights **300 / 400 / 600 only** (no bold or medium anywhere)

## Getting started

> Prerequisite: Node.js 20.19+ or 22.12+ recommended for current Vite.

```bash
npm install
npm run dev        # start the dev server (Vite prints the local URL)
```

Other commands:

```bash
npm run test:run   # run the unit test suite once (27 tests)
npm run test       # watch mode
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build locally
```

## The demo workflow (suggested walkthrough)

1. **Login** — any credentials work; click *Sign in to Portal*.
2. **Home** — product overview, live decision preview, workflow strip.
3. **Simulation → Start Assessment** — the customer journey begins.
4. **Answer the 7 scenarios** (picking option **A** everywhere reproduces the spec's demo path).
5. **Simulation Results** — score **84/100**, risk **Moderate-Low**, commitment **Strong**,
   Rased **Clear**, AI summary, strengths & improvement areas.
6. **Generate Customer Report** — the customer-facing educational report (Download PDF shows the
   demo toast).
7. **Continue to Transaction Input** — defaults are pre-filled from the simulation
   (PKR 1,000,000 · Bank 40 / Investor 60 · risk 0.16 · commitment 0.84 · 14.5% expected).
8. **Run Qist Engine** — a short "computing coalitions" moment, then the results.
9. **Qist Results** — fair shares ≈ Bank 25.7% / Client 41.4% / Investor 32.9%, max deviation
   **≈ 14.3%** → **flagged for review** (see *Demo tips* below — this is intentional).
10. **Review Decision → Decision Dashboard** — combined view + recommendation with pass/fail
    checks (*Manual Review Required* on the default path).
11. **Final Offer** — offer letter with amount, tenure, profit rate, monthly installment and the
    Qist fairness summary.
12. **Operations screens** — Cases (click a row → Customer 360), Documents & KYC (verify the bank
    statement), Rased Monitoring, Notifications, Reports & Analytics.
13. **Settings** — drag the *Qist review threshold* slider; it feeds live into the next Qist run
    and the dashboard.
14. **Sign out** returns to the login screen.

Every screen renders standalone: if you jump straight to Qist Results or the Dashboard without
running the simulation, sensible demo defaults are used (a badge marks "default demo path").

## How the logic works

### SimuLend score
Each scenario option carries scores for six dimensions. The **Financial Awareness Score** is a
weighted average of the per-dimension means:
awareness 30% · budgeting 20% · repayment mindset 20% · risk awareness 15% · consistency 15%.

Risk mapping: 85–100 Low · 70–84 Moderate-Low · 55–69 Moderate · 40–54 Moderate-High · <40 High.
**Commitment** = mean(repayment mindset, consistency): 80+ Strong · 60–79 Moderate · <60 Weak.
**Rased**: consistency ≥ 70 with no contradiction → Clear; 50–69 → Watch; < 50 → Alert. A
contradiction is a spread > 40 in consistency (or > 50 in risk awareness) across answers.

### Qist (exact Shapley)
Return pool `R = amount × rate / 100` (realized rate if > 0, else expected). Coalition values:
empty/single = 0; full = R; Bank+Investor = amount × 2% (base yield);
Bank+Client = R × bankShare × (0.6 + 0.2 × commitment);
Client+Investor = R × investorShare × (0.55 + 0.25 × (1 − risk)).
Shapley values are computed **exactly** over all 6 arrival orders (no sampling), then normalised
into fair shares and compared against the traditional split (Bank 40 / Client 35 / Investor 25).
If the largest gap exceeds the review threshold (default **12%**), the deal is
**flagged for review**.

### Recommendation rules (in order)
1. **Not Recommended** — score < 40 AND High risk AND Rased Alert
2. **Manual Review Required** — deviation > threshold OR Rased Alert OR risk Moderate-High/High
3. **Approve** — score ≥ 75, risk Low/Moderate-Low, deviation ≤ threshold, Rased Clear
4. **Approve with Adjusted Terms** — (score 60–74 OR risk Moderate), deviation ok, Rased Clear/Watch
5. Fallback — Manual Review Required

## Demo tips

- **The default path is flagged on purpose.** With the spec defaults (Bank 40 / Investor 60), the
  Shapley allocation deviates ≈ 14.3% from the traditional split — above the 12% threshold — so
  the demo showcases the *review* branch end-to-end (flag → dashboard → manual-review
  recommendation). This is spec-driven behaviour, not a bug.
- **To show the Approve branch:** on Transaction Input set **Bank 60 / Investor 40** (deviation
  drops to ≈ 6.8%) and re-run Qist — the dashboard then shows **Approve** with all four checks
  passing, and the Final Offer reads as a clean approval.
- Alternatively, raise the review threshold in **Settings** above ~15% and re-run.

## Demo limitations (by design)

- Frontend only — no backend, persistence, or authentication; refresh resets state.
- All customers, cases, alerts, documents and analytics are mock data.
- Qist formulas are prototype assumptions for demonstrating the fairness concept — the coalition
  value function, base yield and thresholds would be calibrated with real portfolio data.
- The "AI summary" is transparent rule-based text generation, not a trained model.
- Scenario option scores are hand-designed to produce interpretable demo outcomes.
- PDF download, uploads, SSO, callbacks and notifications are simulated with toasts.
- Not a Shariah ruling, credit decision or financial advice.

**Production would additionally need:** a scoring service with calibrated/validated weights,
real Rased data ingestion (statements, bureau, device signals), model governance +
explainability audit, Shariah-compliance review of the profit structures, role-based access with
real auth, and localisation (Urdu/Arabic, RTL).

## Design notes

- **DM Sans 300/400/600** — light for secondary text, regular for body, semibold for headings and
  emphasis. `font-bold`/`font-medium` are intentionally absent from the codebase.
- Motion: CSS keyframes (rise/fade/pop/slide/float), staggered card entrances, animated score
  ring and progress bars, hover lift + press feedback on interactive elements, pulsing alert
  dots, drawn chart lines. `prefers-reduced-motion` disables all of it.

## Project structure

```
simulend-qist-mvp/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── main.tsx / App.tsx / state.tsx / styles.css / types.ts
    ├── lib/        format.ts · simulend.ts · qist.ts · recommendation.ts
    ├── data/       scenarios.ts · mockCases.ts
    ├── components/ AppShell · Sidebar · Topbar · Card · Badge · Button ·
    │               MetricCard · ProgressBar · ScoreRing · DataTable
    ├── pages/      17 screens (Login → Final Offer)
    └── tests/      setup.ts · simulend.test.ts · qist.test.ts · recommendation.test.ts
```
