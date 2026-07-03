import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react'
import type { ReactNode } from 'react'
import type { QistInput, QistResult, Route, SimulationResult, Toast, ToastTone } from './types'
import { SCENARIOS, DEMO_SELECTION } from './data/scenarios'
import { MOCK_CUSTOMER } from './data/mockCases'
import {
  computeSimulationResult,
  deriveClientCommitment,
  deriveClientRisk,
} from './lib/simulend'
import { computeQist, DEFAULT_REVIEW_THRESHOLD, DEFAULT_TRADITIONAL_SPLIT } from './lib/qist'

/* ------------------------------------------------------------------ */
/* Defaults                                                            */
/* ------------------------------------------------------------------ */

/** Result of the default demo path (first option in every scenario) — score 84. */
export const DEMO_SIM_RESULT: SimulationResult = computeSimulationResult(
  DEMO_SELECTION.map((optionIndex, i) => SCENARIOS[i].options[optionIndex].scores),
  MOCK_CUSTOMER.name,
)

/** Transaction defaults derived from a SimuLend result (spec section 9.6). */
export function buildDefaultTransaction(sim: SimulationResult): QistInput {
  return {
    financingAmount: 1_000_000,
    bankShare: 40,
    investorShare: 60,
    clientRisk: deriveClientRisk(sim.score),
    clientCommitment: deriveClientCommitment(sim.commitment.value),
    expectedReturnRate: 14.5,
    realizedReturnRate: 0,
    traditionalSplit: { ...DEFAULT_TRADITIONAL_SPLIT },
  }
}

/* ------------------------------------------------------------------ */
/* State + reducer                                                     */
/* ------------------------------------------------------------------ */
interface AppState {
  route: Route
  answers: (number | null)[]
  simResult: SimulationResult | null
  qistInput: QistInput | null
  qistResult: QistResult | null
  selectedCaseId: string | null
  reviewThreshold: number
  toasts: Toast[]
}

type Action =
  | { type: 'NAVIGATE'; route: Route }
  | { type: 'SET_ANSWER'; index: number; option: number }
  | { type: 'RESET_SIMULATION' }
  | { type: 'COMPLETE_SIMULATION'; result: SimulationResult }
  | { type: 'SET_QIST'; input: QistInput; result: QistResult }
  | { type: 'SELECT_CASE'; id: string }
  | { type: 'SET_THRESHOLD'; value: number }
  | { type: 'PUSH_TOAST'; toast: Toast }
  | { type: 'DISMISS_TOAST'; id: number }

const initialState: AppState = {
  route: 'login',
  answers: Array(SCENARIOS.length).fill(null),
  simResult: null,
  qistInput: null,
  qistResult: null,
  selectedCaseId: null,
  reviewThreshold: DEFAULT_REVIEW_THRESHOLD,
  toasts: [],
}

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'NAVIGATE':
      return { ...state, route: action.route }
    case 'SET_ANSWER': {
      const answers = [...state.answers]
      answers[action.index] = action.option
      return { ...state, answers }
    }
    case 'RESET_SIMULATION':
      return { ...state, answers: Array(SCENARIOS.length).fill(null), simResult: null }
    case 'COMPLETE_SIMULATION':
      return { ...state, simResult: action.result, route: 'sim-results' }
    case 'SET_QIST':
      return { ...state, qistInput: action.input, qistResult: action.result, route: 'qist-results' }
    case 'SELECT_CASE':
      return { ...state, selectedCaseId: action.id }
    case 'SET_THRESHOLD':
      return { ...state, reviewThreshold: action.value }
    case 'PUSH_TOAST':
      return { ...state, toasts: [...state.toasts, action.toast] }
    case 'DISMISS_TOAST':
      return { ...state, toasts: state.toasts.filter((t) => t.id !== action.id) }
    default:
      return state
  }
}

/* ------------------------------------------------------------------ */
/* Context                                                             */
/* ------------------------------------------------------------------ */
interface AppContextValue {
  state: AppState
  /** SimuLend result — falls back to the default demo result so pages always render. */
  sim: SimulationResult
  /** Whether `sim` comes from a live run (vs the demo fallback). */
  simIsLive: boolean
  /** Transaction input — falls back to derived defaults. */
  qistInput: QistInput
  /** Qist result — falls back to a computation on default inputs. */
  qist: QistResult
  navigate: (route: Route) => void
  setAnswer: (index: number, option: number) => void
  resetSimulation: () => void
  completeSimulation: () => void
  runQist: (input: QistInput) => void
  selectCase: (id: string, go?: boolean) => void
  setThreshold: (value: number) => void
  toast: (message: string, tone?: ToastTone) => void
  dismissToast: (id: number) => void
}

const AppContext = createContext<AppContextValue | null>(null)

let toastSeq = 1

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  // Scroll back to top whenever the route changes.
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [state.route])

  const navigate = useCallback((route: Route) => dispatch({ type: 'NAVIGATE', route }), [])

  const setAnswer = useCallback(
    (index: number, option: number) => dispatch({ type: 'SET_ANSWER', index, option }),
    [],
  )

  const resetSimulation = useCallback(() => dispatch({ type: 'RESET_SIMULATION' }), [])

  const completeSimulation = useCallback(() => {
    const selected = state.answers.map(
      (answer, i) => SCENARIOS[i].options[answer ?? 0].scores,
    )
    const result = computeSimulationResult(selected, MOCK_CUSTOMER.name)
    dispatch({ type: 'COMPLETE_SIMULATION', result })
  }, [state.answers])

  const runQist = useCallback(
    (input: QistInput) => {
      const result = computeQist(input, state.reviewThreshold)
      dispatch({ type: 'SET_QIST', input, result })
    },
    [state.reviewThreshold],
  )

  const selectCase = useCallback((id: string, go = true) => {
    dispatch({ type: 'SELECT_CASE', id })
    if (go) dispatch({ type: 'NAVIGATE', route: 'customer-360' })
  }, [])

  const setThreshold = useCallback((value: number) => dispatch({ type: 'SET_THRESHOLD', value }), [])

  const toast = useCallback((message: string, tone: ToastTone = 'success') => {
    dispatch({ type: 'PUSH_TOAST', toast: { id: toastSeq++, message, tone } })
  }, [])

  const dismissToast = useCallback((id: number) => dispatch({ type: 'DISMISS_TOAST', id }), [])

  const sim = state.simResult ?? DEMO_SIM_RESULT
  const simIsLive = state.simResult !== null
  const qistInput = state.qistInput ?? buildDefaultTransaction(sim)

  const qist = useMemo(
    () => state.qistResult ?? computeQist(qistInput, state.reviewThreshold),
    [state.qistResult, qistInput, state.reviewThreshold],
  )

  const value: AppContextValue = {
    state,
    sim,
    simIsLive,
    qistInput,
    qist,
    navigate,
    setAnswer,
    resetSimulation,
    completeSimulation,
    runQist,
    selectCase,
    setThreshold,
    toast,
    dismissToast,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>')
  return ctx
}
