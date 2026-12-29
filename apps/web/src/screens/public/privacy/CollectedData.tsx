export function CollectedData() {
  return (
    <>
      <h2>O que guardamos</h2>
      <ul>
        <li>
          <strong>Conta:</strong> seu e-mail e um identificador aleatório. A senha fica no serviço de login
          da Amazon (Cognito), e o Block Apps não tem acesso a ela. O nome só existe se um administrador do
          serviço o cadastrar.
        </li>
        <li>
          <strong>Login com o Google, se você usar:</strong> o e-mail e o identificador da sua conta Google.
        </li>
        <li>
          <strong>Regras:</strong> os aplicativos, sites e palavras que você escolheu bloquear, as proteções
          ligadas, os horários e os pedidos de mudança em espera.
        </li>
        <li>
          <strong>Aparelhos:</strong> um identificador gerado pelo Block Apps, o tipo (Android ou extensão),
          o último acesso e se as permissões de proteção estão ativas.
        </li>
        <li>
          <strong>Configurações:</strong> o tempo de espera para afrouxar uma regra e a quantidade de regras.
        </li>
        <li>
          <strong>Registros técnicos:</strong> cada pedido ao servidor registra endereço IP, tipo de
          navegador ou app, a operação pedida, o horário e o identificador da conta, para segurança e
          correção de falhas.
        </li>
      </ul>
      <h2>O que fica salvo no aparelho</h2>
      <p>
        O app e a extensão guardam uma cópia das regras, que continua valendo mesmo depois de sair da conta.
        Eles e este site também guardam a sua sessão, para você não precisar entrar toda vez. O site não usa
        cookies próprios.
      </p>
    </>
  )
}
