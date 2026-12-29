export function DeviceOnlyData() {
  return (
    <>
      <h2>O que não sai do seu aparelho</h2>
      <ul>
        <li>Os endereços das páginas que você visita.</li>
        <li>O conteúdo da tela.</li>
        <li>O que você pesquisa.</li>
        <li>A lista de aplicativos instalados. Só os aplicativos que você coloca em uma regra são enviados.</li>
      </ul>
      <p>
        No Android, o Block Apps usa o serviço de acessibilidade para saber qual app está aberto e, nos
        navegadores, ler a barra de endereço e identificar abas anônimas. Com o bloqueio de abas anônimas
        ligado, o app também lê, nos navegadores, o texto e a descrição do item em que você toca, só para
        reconhecer o comando de abrir uma dessas abas.
      </p>
      <p>
        A extensão confere os endereços que você abre. No app e na extensão, a comparação é feita no próprio
        aparelho, e o que foi lido não é guardado nem enviado.
      </p>
    </>
  )
}
