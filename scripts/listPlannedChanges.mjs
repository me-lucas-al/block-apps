const CHANGELESS_ACTIONS = new Set(['no-op', 'read'])

async function readStandardInput() {
  let receivedText = ''
  process.stdin.setEncoding('utf8')
  for await (const chunk of process.stdin) receivedText += chunk
  return receivedText
}

function parsePlan(planText) {
  try {
    return JSON.parse(planText)
  } catch {
    throw new Error('The plan JSON could not be read.')
  }
}

function listChangedAttributes({ before, after, after_unknown: afterUnknown }) {
  const knownChanges = Object.keys(after ?? {}).filter(
    (name) => JSON.stringify(before?.[name]) !== JSON.stringify(after[name]),
  )
  const unknownUntilApply = Object.keys(afterUnknown ?? {}).filter((name) => afterUnknown[name] === true)
  return [...new Set([...knownChanges, ...unknownUntilApply])]
}

function describeChange({ address, change }) {
  const actions = change.actions.join('+')
  if (actions !== 'update') return `${actions} ${address}`
  return `${actions} ${address} [${listChangedAttributes(change).join(', ')}]`
}

function describeMove({ address, previous_address: previousAddress }) {
  return `moved ${previousAddress} -> ${address}`
}

const { resource_changes: resourceChanges = [] } = parsePlan(await readStandardInput())
const changedResources = resourceChanges.filter(
  ({ change }) => !change.actions.every((action) => CHANGELESS_ACTIONS.has(action)),
)
const movedResources = resourceChanges.filter(({ previous_address: previousAddress }) => previousAddress)
const removesResources = changedResources.some(({ change }) => change.actions.includes('delete'))

changedResources.map(describeChange).forEach((line) => console.log(line))
movedResources.map(describeMove).forEach((line) => console.log(line))
console.log(`Resources that change: ${changedResources.length}. Moved: ${movedResources.length}.`)
if (removesResources) console.log('WARNING: some resources would be deleted or recreated.')
