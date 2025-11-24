import { useMemo, useState } from 'react'
import './App.css'
import type { TokenEvaluation } from './automaton/lexicalDfa'
import { evaluateToken, getTransitionMatrix, states } from './automaton/lexicalDfa'
import { TokenHistory } from './components/TokenHistory'
import { TokenInput } from './components/TokenInput'
import { TokenResult } from './components/TokenResult'
import { TransitionMatrixView } from './components/TransitionMatrixView'
import { TransitionViewer } from './components/TransitionViewer'

function App() {
  const [currentToken, setCurrentToken] = useState('')
  const [currentEvaluation, setCurrentEvaluation] = useState(() =>
    evaluateToken(''),
  )
  const [history, setHistory] = useState<TokenEvaluation[]>([])

  const transitionMatrix = useMemo(() => getTransitionMatrix(), [])
  const statesForMatrix = states

  const updateToken = (value: string) => {
    setCurrentToken(value)
    setCurrentEvaluation(evaluateToken(value))
  }

  const resetToken = () => {
    setCurrentToken('')
    setCurrentEvaluation(evaluateToken(''))
  }

  const finalizeToken = () => {
    if (!currentToken) {
      return
    }

    const evaluation = evaluateToken(currentToken)
    setHistory((previous) => [evaluation, ...previous])
    resetToken()
  }

  const clearHistory = () => {
    setHistory([])
  }

  return (
    <main className="container">
      <header>
        <h1>Analisador Léxico – DFA para verbos em ar/er/ir</h1>
        <p>
          O autômato lê símbolo a símbolo enquanto você digita. Pressione espaço
          para finalizar cada token e verificar se termina com as terminações
          verbais ar, er ou ir.
        </p>
      </header>

      <section className="grid">
        <TokenInput
          value={currentToken}
          onTokenChange={updateToken}
          onFinalizeToken={finalizeToken}
          onResetToken={resetToken}
        />
        <TokenResult
          token={currentToken}
          finalState={currentEvaluation.finalState}
          accepted={currentEvaluation.accepted}
          stepsCount={currentEvaluation.steps.length}
        />
      </section>

      <section className="grid">
        <TransitionViewer
          steps={currentEvaluation.steps}
          currentState={currentEvaluation.finalState}
        />
        <TokenHistory history={history} onClear={clearHistory} />
      </section>

      <section className="card matrix">
        <h2>Matriz de transição (Estado × Símbolo)</h2>
        <p>
          A tabela destaca em azul claro todas as transições já percorridas pelo token
          em digitação e, em azul escuro, a transição do símbolo mais recente.
        </p>
        <TransitionMatrixView
          matrix={transitionMatrix}
          steps={currentEvaluation.steps}
          states={statesForMatrix}
        />
      </section>
    </main>
  )
}

export default App
