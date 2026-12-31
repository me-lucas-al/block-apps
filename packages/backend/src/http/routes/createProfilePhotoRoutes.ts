import { Hono } from 'hono'
import type { ApiEnv } from '../app/ApiEnv'
import type { ApiUseCases } from '../app/ApiUseCases'
import { readJsonBody } from '../parsing/bodies/readJsonBody'

export function createProfilePhotoRoutes(useCases: ApiUseCases) {
  const routes = new Hono<ApiEnv>()

  routes.get('/', async (context) => {
    const result = await useCases.readProfilePhoto.readProfilePhoto(context.var.user.userId)
    return context.json(result)
  })

  routes.post('/upload-url', async (context) => {
    const body = await readJsonBody(context)
    const result = await useCases.createProfilePhotoUpload.createUploadUrl(
      context.var.user.userId,
      body.contentType,
    )
    return context.json(result)
  })

  routes.delete('/', async (context) => {
    await useCases.deleteProfilePhoto.deleteProfilePhoto(context.var.user.userId)
    return context.body(null, 204)
  })

  return routes
}
