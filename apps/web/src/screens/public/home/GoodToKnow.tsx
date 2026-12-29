import { PageLink } from '../../../components/layout/PageLink'
import { PATHS } from '../../../routing/routes'

export function GoodToKnow() {
  return (
    <section className="home__section">
      <h2>Bom saber antes</h2>
      <div className="facts">
        <div>
          <h3>O que você abre fica com você</h3>
          <p>
            Os endereços são comparados com as regras no próprio aparelho. Eles não são guardados nem
            enviados. Veja a <PageLink path={PATHS.privacy}>política de privacidade</PageLink>.
          </p>
        </div>
        <div>
          <h3>Funciona sem internet</h3>
          <p>As regras ficam salvas no aparelho: sair da conta ou ficar sem internet não libera nada.</p>
        </div>
        <div>
          <h3>É um apoio, não uma garantia</h3>
          <p>
            O bloqueio depende das permissões que você concede e pode falhar. Você pode desinstalar ou{' '}
            <PageLink path={PATHS.accountDeletion}>excluir a conta</PageLink> quando quiser.
          </p>
        </div>
      </div>
    </section>
  )
}
