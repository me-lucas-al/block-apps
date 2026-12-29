import { PageLink } from '../../../components/layout/PageLink'
import { PATHS } from '../../../routing/routes'

export function DataRetention() {
  return (
    <>
      <h2>Por quanto tempo</h2>
      <ul>
        <li>Conta, regras, aparelhos e configurações: até você excluir a conta.</li>
        <li>Cópias de segurança do banco de dados: até 35 dias depois da exclusão.</li>
        <li>Registros técnicos: 30 dias.</li>
        <li>
          Marcador de conta excluída: o identificador aleatório da conta e a data, sem e-mail, sem prazo para
          sair. Ele avisa um aparelho que ficou desligado de que deve liberar os bloqueios.
        </li>
      </ul>
      <p>
        O passo a passo está em <PageLink path={PATHS.accountDeletion}>como excluir a conta</PageLink>.
      </p>
    </>
  )
}
