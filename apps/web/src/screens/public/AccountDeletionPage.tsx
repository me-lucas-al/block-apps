import { DeletedDataSummary } from '../../components/account/DeletedDataSummary'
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
        <li>Abra “Conta” e toque em “Excluir conta”.</li>
        <li>Confirme em “Excluir conta”.</li>
      </ol>
      <h2>Pela extensão do navegador</h2>
      <ol>
        <li>Clique no ícone do Block Apps no navegador e entre na sua conta.</li>
        <li>No topo da janela, abra “Conta” e clique em “Excluir conta”.</li>
        <li>Leia o aviso e confirme em “Excluir conta”.</li>
      </ol>
      <h2>Por este site</h2>
      <ol>
        <li>
          Entre na sua conta e abra <PageLink path={PATHS.accountSettings}>Configurações</PageLink>.
        </li>
        <li>No fim da página, clique em “Excluir conta”.</li>
        <li>Digite o e-mail da conta e clique em “Excluir conta agora”.</li>
      </ol>
      <DeletedDataSummary headingTag="h2" />
      <SupportContact supportEmail={supportEmail} purpose="Se você não consegue entrar na conta" />
      <p>
        Mais detalhes na <PageLink path={PATHS.privacy}>política de privacidade</PageLink>.
      </p>
    </article>
  )
}
