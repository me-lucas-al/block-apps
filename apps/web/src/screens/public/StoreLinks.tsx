import type { StoreLink } from '../../adapters/readPublicLinks'

type StoreLinksProps = {
  readonly stores: readonly StoreLink[]
}

export function StoreLinks({ stores }: StoreLinksProps) {
  if (stores.length === 0) return null

  return (
    <section className="home-section">
      <h2>Instale onde você se distrai</h2>
      <ul className="stores">
        {stores.map(({ storeName, url }) => (
          <li key={storeName}>
            <a className="button button-quiet" href={url} rel="noreferrer">
              {storeName}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
