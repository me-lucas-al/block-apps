import { LegalDocument } from '../../../components/layout/LegalDocument'
import { SupportContact } from '../../../components/layout/SupportContact'
import { CollectedData } from './CollectedData'
import { DataRetention } from './DataRetention'
import { DataSharing } from './DataSharing'
import { DeviceOnlyData } from './DeviceOnlyData'

const DATA_CONTROLLER_NAME = 'Lucas Almeida de Souza'
const EFFECTIVE_DATE = { iso: '2026-12-29', text: '29 de dezembro de 2026' }

type PrivacyPageProps = {
  readonly supportEmail: string | null
}

export function PrivacyPage({ supportEmail }: PrivacyPageProps) {
  return (
    <LegalDocument title="Política de privacidade" effectiveDate={EFFECTIVE_DATE}>
      <p>
        Esta política vale para o app Android, a extensão de navegador e este site. O Block Apps guarda o
        necessário para levar suas regras a todos os seus aparelhos. Não vende dados, não mostra anúncios e
        não usa ferramentas de análise de comportamento.
      </p>
      <DeviceOnlyData />
      <CollectedData />
      <DataSharing />
      <DataRetention />
      <h2>Seus direitos</h2>
      <p>
        A Lei Geral de Proteção de Dados (LGPD) garante, entre outros direitos, acesso, correção e exclusão
        dos seus dados. A exclusão da conta está no app, na extensão e neste site, sem precisar de pedido.
      </p>
      <SupportContact supportEmail={supportEmail} purpose="Para os outros pedidos e dúvidas de privacidade" />
      <h2>Responsável pelos dados</h2>
      <p>{DATA_CONTROLLER_NAME} é o responsável pelos dados pessoais tratados pelo Block Apps.</p>
      <h2>Mudanças nesta política</h2>
      <p>Se esta política mudar, o texto novo aparece nesta página com a nova data de vigência.</p>
    </LegalDocument>
  )
}
