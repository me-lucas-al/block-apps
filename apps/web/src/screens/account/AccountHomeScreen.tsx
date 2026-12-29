import { PageLink } from '../../components/layout/PageLink'
import { PATHS, type SignedInRouteName } from '../../routing/routes'
import { NavigationIcon } from './navigation/NavigationIcon'

type AccountShortcut = {
  readonly routeName: SignedInRouteName
  readonly title: string
  readonly explanation: string
}

const ACCOUNT_SHORTCUTS: readonly AccountShortcut[] = [
  {
    routeName: 'rules',
    title: 'Regras',
    explanation: 'Escolha o que bloquear e em quais horários liberar.',
  },
  {
    routeName: 'accountDevices',
    title: 'Aparelhos',
    explanation: 'Veja onde o Block Apps está instalado e se a proteção está ligada.',
  },
  {
    routeName: 'accountSettings',
    title: 'Configurações',
    explanation: 'Troque a senha ou exclua a conta.',
  },
]

export function AccountHomeScreen() {
  return (
    <section className="stack">
      <header className="page-heading">
        <h1>Sua conta</h1>
        <p className="muted">
          As regras valem no app Android e na extensão do navegador. Entre neles com este mesmo login.
        </p>
      </header>
      <ul className="shortcuts">
        {ACCOUNT_SHORTCUTS.map(({ routeName, title, explanation }) => (
          <li key={routeName}>
            <PageLink path={PATHS[routeName]} className="card shortcut">
              <NavigationIcon routeName={routeName} />
              <strong className="shortcut__title">{title}</strong>
              <span className="muted">{explanation}</span>
            </PageLink>
          </li>
        ))}
      </ul>
    </section>
  )
}
