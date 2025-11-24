export const alphabet = Array.from('abcdefghijklmnopqrstuvwxyz')

export type State =
  | 'q0'
  | 'q1'
  | 'q2'
  | 'q3'
  | 'q4'
  | 'q5'
  | 'q6'
  | 'q7'
  | 'q8'

// q0: início
// q1/q2/q3: última vogal válida (a, e, i)
// q4: estado intermediário (último símbolo não pode formar ar/er/ir)
// q5/q6/q7: estados finais para ar/er/ir
// q8: erro (símbolo fora do alfabeto, embora a entrada seja sanitizada)
export const states: State[] = ['q0', 'q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8']

export const initialState: State = 'q0'
export const acceptingStates: State[] = ['q5', 'q6', 'q7']
export const errorState: State = 'q8'

export type TransitionMatrix = Record<State, Record<string, State>>

export interface TransitionStep {
  index: number
  symbol: string
  fromState: State
  toState: State
}

export interface TokenEvaluation {
  token: string
  steps: TransitionStep[]
  finalState: State
  accepted: boolean
}

const transitionMatrix: TransitionMatrix = buildMatrix()

function buildMatrix(): TransitionMatrix {
  const matrix: TransitionMatrix = {} as TransitionMatrix

  states.forEach((state) => {
    matrix[state] = {} as Record<string, State>

    alphabet.forEach((symbol) => {
      matrix[state][symbol] = resolveTransition(state, symbol)
    })
  })

  return matrix
}

function resolveTransition(current: State, symbol: string): State {
  if (!alphabet.includes(symbol)) {
    return errorState
  }

  const toVowelState = (char: string): State => {
    if (char === 'a') return 'q1'
    if (char === 'e') return 'q2'
    if (char === 'i') return 'q3'
    return 'q4'
  }

  switch (current) {
    case 'q0':
      return toVowelState(symbol)
    case 'q1':
      if (symbol === 'r') return 'q5'
      return toVowelState(symbol)
    case 'q2':
      if (symbol === 'r') return 'q6'
      return toVowelState(symbol)
    case 'q3':
      if (symbol === 'r') return 'q7'
      return toVowelState(symbol)
    case 'q4':
      return toVowelState(symbol)
    case 'q5':
    case 'q6':
    case 'q7':
      // Após reconhecer uma terminação válida, precisamos continuar rastreando a última vogal
      return toVowelState(symbol)
    case 'q8':
    default:
      return errorState
  }
}

export function getNextState(current: State, symbol: string): State {
  const normalized = symbol.toLowerCase()
  if (!alphabet.includes(normalized)) {
    return errorState
  }
  return transitionMatrix[current][normalized]
}

export function evaluateToken(rawToken: string): TokenEvaluation {
  const token = rawToken.toLowerCase().replace(/[^a-z]/g, '')
  const steps: TransitionStep[] = []
  let current = initialState

  for (const symbol of token) {
    const next = getNextState(current, symbol)
    steps.push({
      index: steps.length,
      symbol,
      fromState: current,
      toState: next,
    })
    current = next
  }

  const accepted = token.length > 0 && acceptingStates.includes(current)

  return {
    token,
    steps,
    finalState: current,
    accepted,
  }
}

export function getTransitionMatrix(): TransitionMatrix {
  return transitionMatrix
}
