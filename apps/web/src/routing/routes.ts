export const PATHS = {
  home: '/',
  privacy: '/privacidade',
  terms: '/termos',
  accountDeletion: '/excluir-conta',
  accountDeleted: '/conta-excluida',
  signIn: '/entrar',
  signUp: '/criar-conta',
  googleCallback: '/entrar/google',
  account: '/conta',
  rules: '/conta/regras',
  accountDevices: '/conta/aparelhos',
  accountSettings: '/conta/configuracoes',
} as const

const SIGNED_IN_ROUTE_NAMES = ['account', 'rules', 'accountDevices', 'accountSettings'] as const
const ACCOUNT_ROUTE_NAMES = [
  'signIn',
  'signUp',
  'googleCallback',
  ...SIGNED_IN_ROUTE_NAMES,
] as const

export type RouteName = keyof typeof PATHS | 'notFound'
export type AccountRouteName = (typeof ACCOUNT_ROUTE_NAMES)[number]
export type SignedInRouteName = (typeof SIGNED_IN_ROUTE_NAMES)[number]
export type PublicRouteName = Exclude<RouteName, AccountRouteName>

const PAGE_TITLES: Readonly<Record<RouteName, string>> = {
  home: 'Block Apps: bloqueio de apps e sites por horário',
  privacy: 'Política de privacidade · Block Apps',
  terms: 'Termos de uso · Block Apps',
  accountDeletion: 'Como excluir a conta · Block Apps',
  accountDeleted: 'Conta excluída · Block Apps',
  signIn: 'Entrar · Block Apps',
  signUp: 'Criar conta · Block Apps',
  googleCallback: 'Entrando com o Google · Block Apps',
  account: 'Sua conta · Block Apps',
  rules: 'Regras · Block Apps',
  accountDevices: 'Aparelhos · Block Apps',
  accountSettings: 'Configurações da conta · Block Apps',
  notFound: 'Página não encontrada · Block Apps',
}

const ROUTE_NAME_BY_PATH: ReadonlyMap<string, RouteName> = new Map(
  (Object.keys(PATHS) as (keyof typeof PATHS)[]).map((routeName) => [PATHS[routeName], routeName]),
)

export function readRouteName(pathname: string): RouteName {
  const pathWithoutTrailingSlash = pathname.replace(/\/+$/, '') || '/'
  return ROUTE_NAME_BY_PATH.get(pathWithoutTrailingSlash) ?? 'notFound'
}

export function readPageTitle(routeName: RouteName): string {
  return PAGE_TITLES[routeName]
}

export function isAccountRoute(routeName: RouteName): routeName is AccountRouteName {
  return ACCOUNT_ROUTE_NAMES.some((accountRouteName) => accountRouteName === routeName)
}

export function isSignedInRoute(routeName: RouteName): routeName is SignedInRouteName {
  return SIGNED_IN_ROUTE_NAMES.some((signedInRouteName) => signedInRouteName === routeName)
}
