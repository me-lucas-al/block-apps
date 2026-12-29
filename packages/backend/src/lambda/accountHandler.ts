import { handle } from '@hono/aws-lambda'
import { createAccountUseCases } from '../composition/createAccountUseCases'
import { createCognitoAdminCollaborators } from '../composition/createCognitoAdminCollaborators'
import { createAccountApp } from '../http/app/createAccountApp'
import { createLazyHandler } from './createLazyHandler'

export const accountHandler = createLazyHandler(() =>
  handle(createAccountApp(createAccountUseCases(createCognitoAdminCollaborators()))),
)
