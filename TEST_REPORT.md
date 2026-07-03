# Test Report — SimuLend + Qist Demo MVP

Date: 03 Jul 2026 · Environment: Node v22, Vitest 3 (jsdom)

## Commands

```bash
npm run test:run     # unit tests
npx tsc --noEmit     # strict type check
npm run build        # tsc + Vite production build
```

## Result (actual output)

```
 RUN  v3.2.6 /home/claude/simulend-qist-mvp

 ✓ src/tests/simulend.test.ts (11 tests) 14ms
 ✓ src/tests/qist.test.ts (10 tests) 8ms
 ✓ src/tests/recommendation.test.ts (6 tests) 5ms

 Test Files  3 passed (3)
      Tests  27 passed (27)
```

TypeScript (strict, `noUnusedLocals`/`noUnusedParameters`): **clean**.
Production build: **succeeds** (dist ≈ 339 kB JS / 40 kB CSS before gzip).

## What is tested

### `simulend.test.ts` (11)
- Score bounded 0–100 at both extremes and for **every option** in the 7-scenario bank.
- Default demo path scores in the spec target band (82–84 → actual **84**).
- Risk band boundaries: 85/84, 70/69, 55/54, 40/39 — and the invariant that every score ≥ 70
  maps to Moderate-Low or Low.
- Commitment labels at 90/80 (Strong), 70 (Moderate), 50 (Weak).
- Rased: Clear / Watch / Alert bands, plus contradiction detection (a high-average but
  high-spread pattern must not be Clear).
- Full result assembly: 3 strengths, 2 improvements with tips, summary mentions the customer.

### `qist.test.ts` (10)
- Return pool uses expected rate when realized = 0, realized rate when > 0.
- **Fair shares sum to 1** (9-dp tolerance).
- **Shapley efficiency**: values sum exactly to the return pool.
- Traditional split sums to 1; `maxDeviation` matches a manual recomputation.
- Spec defaults (Bank 40 / Investor 60): deviation > 12% → `flaggedForReview === true`.
- Bank 60 / Investor 40: deviation ≤ 12% → `flaggedForReview === false`.
- Custom thresholds (0.05 flags the clean case; 0.20 clears the default case).

### `recommendation.test.ts` (6)
- Spec case 1: score 82 / Moderate-Low / dev 8% / Clear → **Approve** with the exact spec
  sentence and all 4 checks passing.
- Spec case 2: same profile, dev 15% → **Manual Review Required**.
- Spec case 3: score 30 / High / Alert → **Not Recommended**.
- Score 68 / Moderate / Watch / dev 8% → **Approve with Adjusted Terms**.
- Rased Alert alone forces Manual Review; custom threshold (20%) turns case 2 into Approve.

## Manual checks performed

- `grep` confirms **no `font-bold` / `font-medium`** anywhere and no Inter font references
  (DM Sans 300/400/600 only).
- All required spec strings present: privacy notice, footer, Qist explanation sentence,
  "Report ready for download in demo mode.", the Approve explanation sentence, the Rased
  inconsistency alert title.
- Production build renders all 17 routes from a single state-based router; every page has a
  demo-default fallback so it renders standalone.

## Not covered (demo scope)

- Component/interaction tests (RTL is installed and wired via `src/tests/setup.ts`, but the demo
  suite focuses on the three logic engines the spec asks to verify).
- Visual regression, accessibility audit, E2E flows.
