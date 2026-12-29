import type { StoreLink } from '../../../adapters/readPublicLinks'

type StoreLinksProps = {
  readonly stores: readonly StoreLink[]
}

export function StoreLinks({ stores }: StoreLinksProps) {
  if (stores.length === 0) return null

  return (
    <ul className="row" aria-label="Lojas">
      {stores.map(({ storeName, url }) => (
        <li key={storeName}>
          <a className="button button--quiet" href={url} rel="noreferrer">
            {storeName}
          </a>
        </li>
      ))}
    </ul>
  )
}
