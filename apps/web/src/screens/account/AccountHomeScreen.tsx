import { PageLink } from '../../components/layout/PageLink'
import { PATHS } from '../../routing/routes'

export function AccountHomeScreen() {
  return (
    <section className="prose">
      <h1>Sua conta</h1>
      <p>
        Por enquanto, crie e mude suas regras no app Android ou na extensão do navegador, com este mesmo
        login. As regras chegam a todos os aparelhos ligados à conta.
      </p>
      <p>
        Para encerrar a conta, veja <PageLink path={PATHS.accountDeletion}>como excluir a conta</PageLink>.
      </p>
    </section>
  )
}
