type BlockingPlace = 'Android' | 'Extensão'

type BlockingTarget = {
  readonly name: string
  readonly explanation: string
  readonly places: readonly BlockingPlace[]
}

const BLOCKING_TARGETS: readonly BlockingTarget[] = [
  {
    name: 'Apps',
    explanation: 'Sempre ou fora dos horários liberados.',
    places: ['Android'],
  },
  {
    name: 'Sites',
    explanation: 'O domínio inteiro, com os subdomínios, no navegador do computador.',
    places: ['Extensão'],
  },
  {
    name: 'Buscas',
    explanation: 'Pesquisas com as palavras que você proibir. No Android, no Chrome e no Samsung Internet.',
    places: ['Android', 'Extensão'],
  },
  {
    name: 'Conteúdo adulto',
    explanation: 'Sites adultos conhecidos e pesquisas com palavras adultas.',
    places: ['Android', 'Extensão'],
  },
  {
    name: 'Abas anônimas',
    explanation: 'No Chrome do Android e, se você permitir a extensão no modo anônimo, no computador.',
    places: ['Android', 'Extensão'],
  },
]

export function BlockingTargets() {
  return (
    <section className="home__section">
      <h2>O que dá para bloquear</h2>
      <dl className="targets">
        {BLOCKING_TARGETS.map(({ name, explanation, places }) => (
          <div key={name} className="targets__row">
            <dt>{name}</dt>
            <dd className="muted">{explanation}</dd>
            <dd className="row">
              {places.map((place) => (
                <span key={place} className="badge badge--primary">
                  {place}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
      <p className="muted home__introduction">
        No Android, com o bloqueio de conteúdo adulto ou de abas anônimas ligado, navegadores sem suporte
        ficam bloqueados por inteiro. O bloqueio de abas anônimas também bloqueia o Samsung Internet.
      </p>
    </section>
  )
}
