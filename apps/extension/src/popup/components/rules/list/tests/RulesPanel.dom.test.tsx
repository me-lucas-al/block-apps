import { cleanup, fireEvent, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { failToListRules, listBlockedSite, renderRulesPanel } from './rulesPanelKit'

const CONNECTION_MESSAGE = 'Sem conexão. Verifique a internet e tente de novo.'
const LOADING_TEXT = 'Carregando suas regras…'

describe('RulesPanel', () => {
  afterEach(cleanup)

  it('keeps the loaded rules and their actions when a reload fails', async () => {
    const listRules = vi.fn(listBlockedSite)
    renderRulesPanel(listRules)
    const cancelRemoval = await screen.findByText('Cancelar remoção')

    listRules.mockImplementation(failToListRules)
    fireEvent.click(cancelRemoval)

    expect(await screen.findByText(CONNECTION_MESSAGE)).toBeTruthy()
    expect(screen.getByText('example.com')).toBeTruthy()
    expect(screen.getByText('Cancelar remoção')).toBeTruthy()
    expect(screen.getByText('Tentar de novo')).toBeTruthy()
    expect(screen.queryByText(LOADING_TEXT)).toBeNull()
  })

  it('clears the error after a successful retry without showing the skeleton again', async () => {
    const listRules = vi.fn(listBlockedSite)
    renderRulesPanel(listRules)
    const cancelRemoval = await screen.findByText('Cancelar remoção')
    listRules.mockImplementationOnce(failToListRules)
    fireEvent.click(cancelRemoval)

    fireEvent.click(await screen.findByText('Tentar de novo'))

    expect(screen.getByText('example.com')).toBeTruthy()
    expect(screen.queryByText(LOADING_TEXT)).toBeNull()
    await vi.waitFor(() => expect(screen.queryByText(CONNECTION_MESSAGE)).toBeNull())
  })

  it('does not claim the list is empty when the first load fails', async () => {
    renderRulesPanel(failToListRules)

    expect(screen.getByText(LOADING_TEXT)).toBeTruthy()
    expect(await screen.findByText('Tentar de novo')).toBeTruthy()
    expect(screen.queryByText('Nenhum site bloqueado ainda')).toBeNull()
  })
})
