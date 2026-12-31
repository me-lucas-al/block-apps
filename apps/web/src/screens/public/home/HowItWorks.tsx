import type { StoreLink } from '../../../adapters/readPublicLinks'
import { ChromeExtensionInstallCard } from '../../../components/extension/ChromeExtensionInstallCard'
import { StoreLinks } from './StoreLinks'

type HowItWorksProps = {
  readonly stores: readonly StoreLink[]
}

const FIRST_STEPS = [
  { title: 'Crie a conta', explanation: 'Com e-mail e senha ou com o Google. Ela vale em todos os seus aparelhos.' },
  {
    title: 'Instale onde você se distrai',
    explanation: 'O app no Android, a extensão no Chrome, no Edge ou no Firefox. Entre com o mesmo login.',
  },
  {
    title: 'Diga o que bloquear',
    explanation: 'Sempre, ou com horas livres. A regra criada aqui chega aos aparelhos ligados à conta.',
  },
]

export function HowItWorks({ stores }: HowItWorksProps) {
  const chromeStoreUrl = stores.find(({ storeName }) => storeName === 'Chrome Web Store')?.url ?? null

  return (
    <section className="home__section stack">
      <h2>Como começar</h2>
      <ol className="steps">
        {FIRST_STEPS.map(({ title, explanation }) => (
          <li key={title} className="steps__step">
            <h3>{title}</h3>
            <p>{explanation}</p>
          </li>
        ))}
      </ol>
      <StoreLinks stores={stores} />
      <ChromeExtensionInstallCard chromeStoreUrl={chromeStoreUrl} />
    </section>
  )
}
