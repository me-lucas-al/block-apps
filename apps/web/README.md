# Site para usuários (`@block-apps/web`)

Site em React e Vite para quem usa o Block Apps: apresentação, política de privacidade, termos, como excluir a conta, login e as regras de bloqueio da conta.

## O que não faz

- Ainda não gerencia aparelhos, senha nem a exclusão da conta. Isso continua no app e na extensão.
- Não configura o autenticador (TOTP); só pede o código quando a conta já tem um.

## Rotas

| Rota | Tela |
| --- | --- |
| `/`, `/privacidade`, `/termos`, `/excluir-conta` | públicas; abrem sem login e sem configuração de API |
| `/entrar`, `/criar-conta` | login e cadastro; quem já entrou vai para `/conta` |
| `/entrar/google` | retorno do login com o Google |
| `/conta` | tela inicial da conta; sem login vai para `/entrar` |
| `/conta/regras` | listar, criar, editar e pedir remoção de regras; sem login vai para `/entrar` |

São URLs reais: a hospedagem precisa devolver `index.html` para caminhos desconhecidos. Para criar uma rota, acrescente o caminho e o título em `src/routing/routes.ts`. Rota da área logada entra em `SIGNED_IN_ROUTE_NAMES`, em `AccountRoutes.tsx` e no menu, em `screens/account/navigation/accountNavigationLinks.ts`.

## Regras

- As janelas de horário são os períodos **liberados**; fora delas o alvo fica bloqueado.
- Apertar vale na hora e afrouxar ou remover espera o cooldown da conta. Quem decide é o servidor; o formulário só antecipa a resposta com `isTighteningChange`.
- Regras só do iPhone aparecem para consulta, sem botões.
- O tempo restante usa o relógio do navegador, como no app e na extensão.
- `410` com `account-deleted` encerra a sessão com aviso. O site não guarda regras no navegador.

## Pastas principais (`src/`)

- `routing/`: roteador próprio (caminhos, títulos, navegação e redirecionamento conforme a sessão).
- `ports/` e `adapters/`: contratos, sessão no navegador, login do Google pendente e leitura da configuração.
- `services/`: `createServices.ts`, o ponto de montagem das dependências da área com login.
- `login/`: passos do login, use cases do Google (`google/`) e textos de erro (`failures/`).
- `rules/`: lógica das regras sem React: leitura e agrupamento (`overview/`), montagem (`drafts/`), textos (`texts/`), espera (`changes/`) e erros (`failures/`).
- `session/`: fim da sessão por conta excluída ou login expirado.
- `hooks/`: estado das telas (`rules/`, `session/` e `interaction/` por tópico).
- `screens/`: `public/`, `access/` (login e cadastro) e `account/` (área logada, carregada à parte).
- `components/`: `layout/`, `forms/`, `rules/` e `schedule/` (a semana de exemplo da página inicial e a prévia dos horários).

## Configuração

Copie `.env.example` para `.env`.

| Variável | Uso |
| --- | --- |
| `VITE_API_URL`, `VITE_COGNITO_USER_POOL_ID`, `VITE_COGNITO_CLIENT_ID` | outputs do Terraform. Sem uma delas, o login mostra "Entrada indisponível" e as páginas públicas continuam abrindo |
| `VITE_COGNITO_HOSTED_DOMAIN` | login com o Google e revogação da sessão ao sair. Sem ela, o botão do Google some e sair avisa que o token não foi invalidado no servidor |
| `VITE_SUPPORT_EMAIL` | e-mail de suporte nas páginas públicas |
| `VITE_PLAY_STORE_URL`, `VITE_CHROME_STORE_URL`, `VITE_EDGE_STORE_URL`, `VITE_FIREFOX_STORE_URL` | links das lojas |

E-mail e links sem valor são omitidos das páginas. O client do Cognito precisa ter `<origem>/entrar/google` nas URLs de retorno, e a origem do site precisa estar no CORS da API.

## Login com o Google

A página inteira vai para o provedor e volta em `/entrar/google`. O verificador PKCE e o `state` ficam no `sessionStorage`, valem para uma única volta e o `state` é conferido antes da troca do código.

## Textos legais

A data de vigência fica em `src/components/layout/LegalDocument.tsx`. Mude a data sempre que mudar o texto, e revise a política quando o sistema passar a guardar algo novo.

## Comandos

```powershell
pnpm --filter @block-apps/web dev
pnpm --filter @block-apps/web build
pnpm --filter @block-apps/web test
pnpm --filter @block-apps/web typecheck
```

`dev` abre em `http://localhost:5174`.

`vite.config.ts` define `global` como `globalThis` porque `amazon-cognito-identity-js` usa esse nome e o navegador não o tem.

## Documentação

- [Exclusão de conta no backend](../../docs/BACKEND.md)
- [Lançamento](../../docs/LAUNCH.md)
- [Convenções de código](../../docs/CONVENTIONS.md)
