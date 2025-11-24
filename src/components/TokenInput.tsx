import type { ChangeEvent, KeyboardEvent } from 'react'

interface TokenInputProps {
  value: string
  onTokenChange: (value: string) => void
  onFinalizeToken: () => void
  onResetToken: () => void
}

export function TokenInput({
  value,
  onTokenChange,
  onFinalizeToken,
  onResetToken,
}: TokenInputProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const sanitized = event.target.value
      .toLowerCase()
      .replace(/[^a-z]/g, '')

    onTokenChange(sanitized)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === ' ') {
      event.preventDefault()
      onFinalizeToken()
    }

    if (event.key === 'Enter') {
      event.preventDefault()
      onFinalizeToken()
    }
  }

  return (
    <div className="card">
      <label htmlFor="tokenInput">Digite um token (letras a-z):</label>
      <input
        id="tokenInput"
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder="Escreva e pressione espaço para validar"
        autoFocus
      />
      <div className="actions">
        <button type="button" onClick={onFinalizeToken} disabled={!value}>
          Verificar token
        </button>
        <button type="button" onClick={onResetToken} disabled={!value}>
          Limpar token
        </button>
      </div>
    </div>
  )
}
