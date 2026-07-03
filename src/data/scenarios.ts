import type { Scenario } from '../types'

/**
 * 7 interactive scenarios. Every option carries scores for all six measured
 * dimensions. There are no right/wrong answers — the scores describe the
 * financial behaviour the choice most likely reflects.
 *
 * The default demo path (first option in each scenario) produces a
 * Financial Awareness Score of 84 (Moderate-Low risk), per the spec's
 * 82–84 target.
 */
export const SCENARIOS: Scenario[] = [
  {
    id: 1,
    title: 'Unexpected Expense',
    situation:
      "Aisha's car needs urgent repairs costing PKR 45,000. She wasn't expecting this expense this month. What should she do?",
    options: [
      {
        id: 'A',
        text: 'Use emergency savings set aside for situations like this.',
        scores: { awareness: 88, budgeting: 86, repaymentMindset: 84, riskAwareness: 82, consistency: 84, commitment: 86 },
      },
      {
        id: 'B',
        text: 'Put it on a credit card and worry about paying it later.',
        scores: { awareness: 46, budgeting: 42, repaymentMindset: 50, riskAwareness: 38, consistency: 52, commitment: 48 },
      },
      {
        id: 'C',
        text: 'Delay other non-essential expenses this month to cover the repair.',
        scores: { awareness: 80, budgeting: 88, repaymentMindset: 74, riskAwareness: 72, consistency: 78, commitment: 76 },
      },
      {
        id: 'D',
        text: 'Borrow the amount from family or friends.',
        scores: { awareness: 58, budgeting: 54, repaymentMindset: 60, riskAwareness: 56, consistency: 58, commitment: 60 },
      },
    ],
  },
  {
    id: 2,
    title: 'Annual Bonus',
    situation:
      "Bilal receives an annual bonus equal to one month's salary. How should he use it?",
    options: [
      {
        id: 'A',
        text: 'Split it — save half, pay down existing dues, and keep a small treat.',
        scores: { awareness: 84, budgeting: 88, repaymentMindset: 80, riskAwareness: 78, consistency: 82, commitment: 84 },
      },
      {
        id: 'B',
        text: 'Upgrade his phone and lifestyle — bonuses are for enjoying.',
        scores: { awareness: 34, budgeting: 30, repaymentMindset: 36, riskAwareness: 32, consistency: 40, commitment: 36 },
      },
      {
        id: 'C',
        text: "Invest all of it in a friend's business promising 40% returns.",
        scores: { awareness: 40, budgeting: 44, repaymentMindset: 42, riskAwareness: 20, consistency: 42, commitment: 40 },
      },
      {
        id: 'D',
        text: 'Leave it in his current account until he decides later.',
        scores: { awareness: 58, budgeting: 56, repaymentMindset: 54, riskAwareness: 60, consistency: 56, commitment: 52 },
      },
    ],
  },
  {
    id: 3,
    title: 'Mid-Month Budget Squeeze',
    situation:
      'Halfway through the month, Sana notices she has already spent 70% of her monthly budget. What is her best next step?',
    options: [
      {
        id: 'A',
        text: 'Review her expenses and set a spending cap for the rest of the month.',
        scores: { awareness: 82, budgeting: 90, repaymentMindset: 78, riskAwareness: 76, consistency: 84, commitment: 82 },
      },
      {
        id: 'B',
        text: 'Continue as usual and try to adjust next month instead.',
        scores: { awareness: 40, budgeting: 32, repaymentMindset: 42, riskAwareness: 44, consistency: 38, commitment: 40 },
      },
      {
        id: 'C',
        text: 'Top up from savings without tracking where the money goes.',
        scores: { awareness: 52, budgeting: 44, repaymentMindset: 50, riskAwareness: 48, consistency: 50, commitment: 52 },
      },
      {
        id: 'D',
        text: 'Track spending daily and cut discretionary purchases until month end.',
        scores: { awareness: 78, budgeting: 86, repaymentMindset: 74, riskAwareness: 72, consistency: 82, commitment: 80 },
      },
    ],
  },
  {
    id: 4,
    title: 'Installment vs Social Obligation',
    situation:
      'Usman has a financing installment due and a close friend’s wedding gift to arrange in the same week. Cash is tight. What should he do?',
    options: [
      {
        id: 'A',
        text: 'Pay the installment first and scale down the gift.',
        scores: { awareness: 84, budgeting: 78, repaymentMindset: 92, riskAwareness: 80, consistency: 84, commitment: 88 },
      },
      {
        id: 'B',
        text: 'Delay the installment a few days and pay for the gift first.',
        scores: { awareness: 38, budgeting: 42, repaymentMindset: 26, riskAwareness: 36, consistency: 34, commitment: 32 },
      },
      {
        id: 'C',
        text: 'Take a small payday loan so he can afford both comfortably.',
        scores: { awareness: 30, budgeting: 34, repaymentMindset: 32, riskAwareness: 18, consistency: 36, commitment: 30 },
      },
      {
        id: 'D',
        text: 'Call the bank first to ask about options before missing anything.',
        scores: { awareness: 76, budgeting: 68, repaymentMindset: 78, riskAwareness: 70, consistency: 72, commitment: 74 },
      },
    ],
  },
  {
    id: 5,
    title: 'Building a Safety Net',
    situation:
      'Hina earns a fixed salary and wants to build an emergency fund. Which approach should she take?',
    options: [
      {
        id: 'A',
        text: 'Auto-transfer 10% into a separate account on salary day, before spending.',
        scores: { awareness: 86, budgeting: 88, repaymentMindset: 82, riskAwareness: 80, consistency: 88, commitment: 88 },
      },
      {
        id: 'B',
        text: 'Save whatever is left over at the end of each month.',
        scores: { awareness: 52, budgeting: 48, repaymentMindset: 50, riskAwareness: 52, consistency: 46, commitment: 50 },
      },
      {
        id: 'C',
        text: 'Rely on a rotating savings committee (ROSCA) with colleagues.',
        scores: { awareness: 60, budgeting: 62, repaymentMindset: 58, riskAwareness: 54, consistency: 64, commitment: 62 },
      },
      {
        id: 'D',
        text: 'Skip the fund — her credit card is the backup for emergencies.',
        scores: { awareness: 30, budgeting: 28, repaymentMindset: 32, riskAwareness: 22, consistency: 30, commitment: 28 },
      },
    ],
  },
  {
    id: 6,
    title: 'A Tempting Offer',
    situation:
      'A WhatsApp group offers a "guaranteed" investment returning 8% per month with no risk. What should a member do?',
    options: [
      {
        id: 'A',
        text: 'Decline, and verify any scheme with the regulator (SECP) before investing.',
        scores: { awareness: 88, budgeting: 74, repaymentMindset: 76, riskAwareness: 94, consistency: 80, commitment: 78 },
      },
      {
        id: 'B',
        text: 'Invest a small test amount to see if the returns are real.',
        scores: { awareness: 48, budgeting: 50, repaymentMindset: 46, riskAwareness: 36, consistency: 50, commitment: 46 },
      },
      {
        id: 'C',
        text: 'Invest most savings — guaranteed monthly returns are rare.',
        scores: { awareness: 18, budgeting: 20, repaymentMindset: 22, riskAwareness: 8, consistency: 24, commitment: 20 },
      },
      {
        id: 'D',
        text: 'Ask friends whether they got paid, then decide based on that.',
        scores: { awareness: 44, budgeting: 46, repaymentMindset: 42, riskAwareness: 34, consistency: 46, commitment: 44 },
      },
    ],
  },
  {
    id: 7,
    title: 'Variable Income Discipline',
    situation:
      "Fahad is a freelancer whose income varies month to month. How should he handle his financing installments?",
    options: [
      {
        id: 'A',
        text: 'Reserve the installment amount first whenever he is paid, in a buffer account.',
        scores: { awareness: 82, budgeting: 80, repaymentMindset: 88, riskAwareness: 78, consistency: 90, commitment: 92 },
      },
      {
        id: 'B',
        text: 'Pay when big projects land and skip the lean months.',
        scores: { awareness: 30, budgeting: 28, repaymentMindset: 24, riskAwareness: 30, consistency: 26, commitment: 24 },
      },
      {
        id: 'C',
        text: 'Set a fixed smaller auto-payment and top up in good months.',
        scores: { awareness: 78, budgeting: 76, repaymentMindset: 84, riskAwareness: 74, consistency: 84, commitment: 86 },
      },
      {
        id: 'D',
        text: 'Ask relatives to cover installments during lean months.',
        scores: { awareness: 46, budgeting: 44, repaymentMindset: 48, riskAwareness: 44, consistency: 46, commitment: 48 },
      },
    ],
  },
]

/** Default demo path — the first option of every scenario (score 84). */
export const DEMO_SELECTION: number[] = [0, 0, 0, 0, 0, 0, 0]

/** What the simulation measures — shown in the right-hand panel. */
export const MEASURED_DIMENSIONS = [
  { label: 'Budgeting Behavior', detail: 'How spending is planned and adjusted' },
  { label: 'Repayment Mindset', detail: 'How obligations are prioritised' },
  { label: 'Risk Awareness', detail: 'How offers and risks are evaluated' },
  { label: 'Consistency', detail: 'How stable the behaviour pattern is' },
]
