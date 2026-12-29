import { PageLink } from '../../components/layout/PageLink'
import { PATHS } from '../../routing/routes'

export function AccountHomeScreen() {
  return (
    <section className="prose">
      <h1>Sua conta</h1>
      <p>
        Veja em <PageLink path={PATHS.accountDevices}>Aparelhos</PageLink> onde o Block Apps está instalado e
        se a proteção está ligada. Em <PageLink path={PATHS.accountSettings}>Configurações</PageLink>, troque
        a senha ou exclua a conta.
      </p>
      <p>
        Por enquanto, crie e mude suas regras no app Android ou na extensão do navegador, com este mesmo
        login. As regras chegam a todos os aparelhos ligados à conta.
      </p>
    </section>
  )
}
