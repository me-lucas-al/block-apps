import { LegalDocument } from '../../components/layout/LegalDocument'
import { PageLink } from '../../components/layout/PageLink'
import { SupportContact } from '../../components/layout/SupportContact'
import { PATHS } from '../../routing/routes'

const EFFECTIVE_DATE = { iso: '2026-12-28', text: '28 de dezembro de 2026' }

type TermsPageProps = {
  readonly supportEmail: string | null
}

export function TermsPage({ supportEmail }: TermsPageProps) {
  return (
    <LegalDocument title="Termos de uso" effectiveDate={EFFECTIVE_DATE}>
      <p>Ao criar uma conta ou usar o app Android, a extensão ou este site, você aceita estes termos.</p>
      <h2>O serviço</h2>
      <p>
        O Block Apps bloqueia aplicativos, sites e buscas conforme as regras que você cria, e sincroniza
        essas regras entre os seus aparelhos. O uso é gratuito.
      </p>
      <h2>Sua conta</h2>
      <p>
        Use um e-mail seu, guarde a senha em segurança e instale o Block Apps só em aparelhos seus ou com a
        permissão do dono.
      </p>
      <h2>Tempo de espera</h2>
      <p>
        Remover uma regra ou liberar mais horários só vale depois de uma espera, de 24 horas por padrão.
        Essa demora faz parte do serviço. Excluir a conta encerra as regras sem espera.
      </p>
      <h2>Limites do bloqueio</h2>
      <p>
        O bloqueio depende das permissões que você concede, do sistema e do navegador. Ele pode falhar,
        deixar passar algo ou bloquear algo a mais, e pode parar se você retirar as permissões ou desinstalar
        o Block Apps. Não use o serviço como única proteção em situações de risco.
      </p>
      <h2>Uso indevido</h2>
      <p>
        Não tente acessar contas de outras pessoas, sobrecarregar o serviço ou burlar a segurança dele.
        Contas usadas para isso podem ser excluídas.
      </p>
      <h2>Fim do uso</h2>
      <p>
        Você pode parar quando quiser. Veja{' '}
        <PageLink path={PATHS.accountDeletion}>como excluir a conta</PageLink> e, na{' '}
        <PageLink path={PATHS.privacy}>política de privacidade</PageLink>, o que acontece com os seus dados.
      </p>
      <h2>Mudanças nestes termos</h2>
      <p>Se estes termos mudarem, o texto novo aparece nesta página com a nova data de vigência.</p>
      <SupportContact supportEmail={supportEmail} purpose="Em caso de dúvida" />
    </LegalDocument>
  )
}
