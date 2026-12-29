import { PageLink } from '../../components/layout/PageLink'
import { SupportContact } from '../../components/layout/SupportContact'
import { PATHS } from '../../routing/routes'

type AccountDeletionPageProps = {
  readonly supportEmail: string | null
}

export function AccountDeletionPage({ supportEmail }: AccountDeletionPageProps) {
  return (
    <article className="prose">
      <h1>Como excluir a conta</h1>
      <p>A exclusão da conta do Block Apps é imediata e não dá para desfazer.</p>
      <h2>Pelo app Android</h2>
      <ol>
        <li>Abra o Block Apps e entre na sua conta.</li>
        <li>No topo da tela inicial, toque em “Excluir conta”.</li>
        <li>Confirme em “Excluir conta”.</li>
      </ol>
      <h2>Pela extensão do navegador</h2>
      <ol>
        <li>Clique no ícone do Block Apps no navegador e entre na sua conta.</li>
        <li>No fim da janela, clique em “Excluir conta”.</li>
        <li>Confirme a exclusão.</li>
      </ol>
      <h2>Por este site</h2>
      <p>Em breve. Por enquanto, use o app ou a extensão.</p>
      <h2>O que é apagado</h2>
      <ul>
        <li>Seu login: e-mail, senha e nome, se houver.</li>
        <li>Suas regras e os pedidos de mudança em espera.</li>
        <li>A lista dos seus aparelhos e as configurações.</li>
      </ul>
      <p>Cada aparelho libera os bloqueios quando voltar a se conectar ao serviço.</p>
      <h2>O que fica</h2>
      <ul>
        <li>Cópias de segurança do banco de dados, por até 35 dias.</li>
        <li>Registros técnicos dos pedidos ao servidor, por 30 dias.</li>
        <li>
          Um marcador com o identificador aleatório da conta e a data, sem e-mail e sem prazo para sair. Ele
          avisa os aparelhos de que a conta foi excluída.
        </li>
      </ul>
      <SupportContact supportEmail={supportEmail} purpose="Se você não consegue entrar na conta" />
      <p>
        Mais detalhes na <PageLink path={PATHS.privacy}>política de privacidade</PageLink>.
      </p>
    </article>
  )
}
