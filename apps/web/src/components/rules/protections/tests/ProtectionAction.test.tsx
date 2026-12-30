import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { ProtectionAction } from '../ProtectionAction'

function renderAction(turnedOn: boolean, turningOff: boolean): string {
  const ignore = () => undefined
  return renderToStaticMarkup(
    <ProtectionAction
      title="Bloquear aba anônima"
      turnedOn={turnedOn}
      turningOff={turningOff}
      busy={false}
      onTurnOn={ignore}
      onAskTurnOff={ignore}
      onCancelTurnOff={ignore}
    />,
  )
}

describe('ProtectionAction', () => {
  it('is a switch that tells whether the protection is on', () => {
    expect(renderAction(true, false)).toContain('role="switch" class="switch" aria-checked="true"')
    expect(renderAction(false, false)).toContain('aria-checked="false"')
  })

  it('keeps saying it is on while the turn off waits', () => {
    const markup = renderAction(true, true)

    expect(markup).toContain('Ligada')
    expect(markup).toContain('Cancelar pedido')
    expect(markup).not.toContain('role="switch"')
  })
})
