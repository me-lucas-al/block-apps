import { BrandName } from '../layout/BrandName'

export function LoadingScreen() {
  return (
    <main className="auth">
      <BrandName />
      <p className="muted" role="status">Carregando…</p>
    </main>
  )
}
