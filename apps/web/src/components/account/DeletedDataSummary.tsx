type DeletedDataSummaryProps = {
  readonly headingTag: 'h2' | 'h3'
}

export function DeletedDataSummary({ headingTag: HeadingTag }: DeletedDataSummaryProps) {
  return (
    <>
      <HeadingTag>O que é apagado</HeadingTag>
      <ul>
        <li>Seu login: e-mail, senha e nome, se houver.</li>
        <li>Suas regras e os pedidos de mudança em espera.</li>
        <li>A lista dos seus aparelhos e as configurações.</li>
      </ul>
      <p>Cada aparelho libera os bloqueios quando voltar a se conectar ao serviço.</p>
      <HeadingTag>O que fica</HeadingTag>
      <ul>
        <li>Cópias de segurança do banco de dados, por até 35 dias.</li>
        <li>Registros técnicos dos pedidos ao servidor, por 30 dias.</li>
        <li>
          Um marcador com o identificador aleatório da conta e a data, sem e-mail e sem prazo para sair. Ele
          avisa os aparelhos de que a conta foi excluída.
        </li>
      </ul>
    </>
  )
}
