import { Hono } from 'hono'
import type { ApiEnv } from '../app/ApiEnv'
import type { ApiUseCases } from '../app/ApiUseCases'
import { parseNewBlockGroupBody, parseUpdateBlockGroupBody } from '../parsing/bodies/parseBlockGroupBody'
import { readJsonBody } from '../parsing/bodies/readJsonBody'

export function createGroupsRoutes(useCases: ApiUseCases) {
  const routes = new Hono<ApiEnv>()

  routes.get('/', async (context) => {
    const groups = await useCases.listBlockGroups.listBlockGroups(context.var.user.userId)
    return context.json(groups)
  })

  routes.post('/', async (context) => {
    const input = parseNewBlockGroupBody(await readJsonBody(context))
    const group = await useCases.createBlockGroup.createBlockGroup(context.var.user.userId, input)
    return context.json(group, 201)
  })

  routes.patch('/:groupId', async (context) => {
    const groupId = context.req.param('groupId')
    const input = parseUpdateBlockGroupBody(await readJsonBody(context))
    const group = await useCases.updateBlockGroup.updateBlockGroup(
      context.var.user.userId,
      groupId,
      input,
    )
    return context.json(group)
  })

  routes.delete('/:groupId', async (context) => {
    const groupId = context.req.param('groupId')
    await useCases.deleteBlockGroup.deleteBlockGroup(context.var.user.userId, groupId)
    return context.body(null, 204)
  })

  return routes
}
