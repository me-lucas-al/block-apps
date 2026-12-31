export const CHROME_EXTENSION_DOWNLOAD_PATH = '/downloads/block-apps-extension.zip'

type ChromeExtensionInstallCardProps = {
  readonly chromeStoreUrl?: string | null
}

const STORE_STEPS = [
  'Clique no botão acima para abrir a página do Block Apps na Chrome Web Store e clique em “Usar no Chrome”.',
  'Fixe o ícone do Block Apps na barra de extensões do navegador.',
  'Abra a extensão e entre com esta mesma conta para sincronizar e ativar os bloqueios.',
]

const MANUAL_STEPS = [
  'Clique no botão acima para baixar o arquivo .zip e extraia o conteúdo para uma pasta no computador.',
  'No Google Chrome, abra chrome://extensions e ative o “Modo do desenvolvedor” no canto superior direito.',
  'Clique em “Carregar sem compactação” e selecione a pasta extraída.',
  'Abra a extensão do Block Apps e entre com esta mesma conta para os bloqueios funcionarem.',
]

export function ChromeExtensionInstallCard({ chromeStoreUrl }: ChromeExtensionInstallCardProps) {
  const resolvedStoreUrl =
    chromeStoreUrl === undefined ? import.meta.env.VITE_CHROME_STORE_URL || null : chromeStoreUrl
  const steps = resolvedStoreUrl ? STORE_STEPS : MANUAL_STEPS

  return (
    <section className="card stack">
      <h2>Instalar a extensão do Chrome</h2>
      <p className="muted">
        Para que os bloqueios de sites e buscas funcionem no navegador, instale a extensão do Block Apps
        no Google Chrome e entre com a sua conta.
      </p>
      <div className="row">
        {resolvedStoreUrl ? (
          <a className="button" href={resolvedStoreUrl} target="_blank" rel="noreferrer">
            Instalar na Chrome Web Store
          </a>
        ) : (
          <a className="button" href={CHROME_EXTENSION_DOWNLOAD_PATH} download>
            Baixar extensão do Chrome (.zip)
          </a>
        )}
      </div>
      <ol className="stack stack--snug">
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </section>
  )
}
