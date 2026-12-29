type BlockedPageProps = {
  readonly blockedSite: string | null
  readonly blockedKeyword: string | null
  readonly onLeave: () => void
}

export function BlockedPage({ blockedSite, blockedKeyword, onLeave }: BlockedPageProps) {
  return (
    <main className="blocked">
      <div className="blocked__message">
        <p className="blocked__brand">Block Apps</p>
        {blockedKeyword ? (
          <>
            <h1>A busca por “{blockedKeyword}” está bloqueada</h1>
            <p>É uma das suas regras. Tente pesquisar outra coisa.</p>
          </>
        ) : (
          <>
            <h1>{blockedSite ?? 'Este site'} está bloqueado agora</h1>
            <p>É uma das suas regras. Se ela tiver horários permitidos, o site abre neles.</p>
          </>
        )}
        <button type="button" className="button blocked__leave" onClick={onLeave}>
          Sair desta página
        </button>
      </div>
    </main>
  )
}
