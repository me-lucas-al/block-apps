# @block-apps/api

Camada de acesso a dados e de autenticação compartilhada pelos três clientes (extensão, painel e app). Fala com o backend por HTTP e com o Cognito.

## O que não faz

- Não tem tela.
- Não guarda sessão por conta própria: `SessionStorage` é um contrato. Cada cliente entrega o seu (`SecureSessionStorage` no mobile, `WebSessionStorage` no painel, `ChromeSessionStorage` na extensão); aqui só existe `MemorySessionStorage`.
- Não decide regra de bloqueio (isso é de `packages/core`).

## Pastas principais (`src/`)

- `auth/cognito/`: login por senha com SRP, desafios (nova senha, TOTP), fluxo OAuth do Google, renovação e revogação de tokens.
- `auth/contracts/`: contratos de autenticação, sessão e armazenamento. `SignInResult` é o resultado de `signInWithPassword`: `signed_in`, `mfa_totp_required`, `mfa_setup_required` (com `secretCode`), `new_password_required`, `unconfirmed_user` e `password_reset_required`. As telas decidem o próximo passo por `kind`, e `assertUnreachableSignInResult` garante que todos os casos sejam tratados. Só erros de verdade (senha errada, rede) são lançados.
- `auth/google/` e `auth/pkce/`: passos compartilhados do login com Google e o PKCE.
- `auth/session/`: `LocalUserSession`, a sessão do usuário atual, e a leitura do ID token (`isGoogleOnlyIdToken` reconhece a conta que só entra com o Google).
- `account/`: textos da exclusão de conta, `readAccountDeletionState` (lê `account-deleted` e `account-deletion-in-progress` de uma falha da API) e a liberação das regras.
- `http/client/`: `HttpApiClient` (renova o token em 401) e `ApiError`.
- `repositories/contracts/`: o que os clientes pedem ao servidor (regras, mudanças pendentes, dispositivos, usuários do painel).
- `repositories/http/`: implementações dos contratos sobre `HttpApiClient`.
- `polling/`: `RulePoller`, que relê as regras de tempos em tempos.
- `config/` e `subscription/`: leitura obrigatória de configuração e o tipo de cancelamento de assinatura.

A API pública sai de `src/index.ts`.

## Testes

```powershell
pnpm --filter @block-apps/api test
pnpm --filter @block-apps/api typecheck
```

Os testes ficam em `tests/`, na raiz do pacote. `tests/integration/` liga os repositórios ao app do backend em memória (por isso o `package.json` tem `@block-apps/backend` como dependência de desenvolvimento).

## Documentação

- [Convenções de código](../../docs/CONVENTIONS.md)
- [Rotas que os repositórios chamam](../../docs/BACKEND.md)
