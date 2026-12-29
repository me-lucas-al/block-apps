export function AccountLoadFailureScreen() {
  return (
    <div className="access card stack">
      <h1>A página não carregou</h1>
      <p>Confira sua internet e carregue de novo.</p>
      <button type="button" className="button" onClick={() => window.location.reload()}>
        Carregar de novo
      </button>
    </div>
  )
}
