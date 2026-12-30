import { OpeningLock } from './OpeningLock'

export function GoogleSignInProgress() {
  return (
    <div className="access access--centered card stack">
      <OpeningLock />
      <h1>Entrando</h1>
      <p role="status">O Google confirmou. Estamos abrindo sua conta.</p>
    </div>
  )
}
