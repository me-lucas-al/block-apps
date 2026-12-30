import { EXAMPLE_APPS } from './exampleApps'
import { PhoneApp } from './PhoneApp'

const OPEN_APPS_TEXT = EXAMPLE_APPS.filter(({ closingHour }) => closingHour)
  .map(({ name, closingHour }) => `${name} livre até as ${closingHour}`)
  .join(', ')
const PHONE_DESCRIPTION = `Exemplo de celular às 12h24 de uma quarta-feira: ${OPEN_APPS_TEXT} e os outros apps bloqueados.`

export function PhonePreview() {
  return (
    <div className="phone" role="img" aria-label={PHONE_DESCRIPTION}>
      <div className="phone__screen">
        <p className="phone__clock">12:24</p>
        <p className="phone__weekday">quarta-feira</p>
        <div className="phone__apps">
          {EXAMPLE_APPS.map((app) => (
            <PhoneApp key={app.name} app={app} />
          ))}
        </div>
      </div>
    </div>
  )
}
