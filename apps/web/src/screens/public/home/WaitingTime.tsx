export function WaitingTime() {
  return (
    <section className="home__section">
      <h2>Bloquear é na hora. Afrouxar leva tempo.</h2>
      <p className="home__introduction">
        A espera segura a decisão que você tomou com calma. Se a vontade passar antes, é só cancelar o
        pedido.
      </p>
      <div className="waiting">
        <div className="card stack stack--snug">
          <h3>Vale na hora</h3>
          <ul className="waiting__changes">
            <li>Criar uma regra</li>
            <li>Tirar horários livres</li>
            <li>Ligar uma proteção</li>
          </ul>
        </div>
        <div className="card stack stack--snug waiting__later">
          <h3>Vale depois da espera, de 24 horas por padrão</h3>
          <ul className="waiting__changes">
            <li>Remover uma regra</li>
            <li>Liberar mais horários</li>
            <li>Desligar uma proteção</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
