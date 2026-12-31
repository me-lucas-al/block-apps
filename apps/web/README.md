# Site para usuários (`@block-apps/web`)

Site em React e Vite para quem usa o Block Apps: apresentação, política de privacidade, termos, como excluir a conta, login e a área da conta (regras de bloqueio, aparelhos, troca de senha e exclusão).

## O que não faz

- Não remove aparelhos da lista: a API não tem essa rota.
- Não configura o autenticador (TOTP); só pede o código quando a conta já tem um.

## Rotas

| Rota | Tela |
| --- | --- |
| `/`, `/privacidade`, `/termos`, `/excluir-conta` | públicas; abrem sem login e sem configuração de API |
| `/conta-excluida` | pública; conclusão depois de excluir a conta |
| `/entrar`, `/criar-conta` | login e cadastro; quem já entrou vai para `/conta` |
| `/entrar/google` | retorno do login com o Google |
| `/conta` | tela inicial da conta; sem login vai para `/entrar` |
| `/conta/regras` | listar, criar, editar e pedir remoção de regras; sem login vai para `/entrar` |
| `/conta/aparelhos` | aparelhos ligados à conta, último acesso e estado da proteção; sem login vai para `/entrar` |
| `/conta/configuracoes` | e-mail, troca de senha e exclusão da conta; sem login vai para `/entrar` |

São URLs reais: a hospedagem precisa devolver `index.html` para caminhos desconhecidos. Para criar uma rota, acrescente o caminho e o título em `src/routing/routes.ts`. Rota da área logada entra em `SIGNED_IN_ROUTE_NAMES`, em `SignedInScreen.tsx` e no menu, em `screens/account/navigation/accountNavigationLinks.ts`.

## Regras

- As janelas de horário são os períodos **liberados**; fora delas o alvo fica bloqueado.
- Apertar vale na hora e afrouxar ou remover espera o cooldown da conta. Quem decide é o servidor; o formulário só antecipa a resposta com `isTighteningChange`.
- Regras só do iPhone aparecem para consulta, sem botões.
- O tempo restante usa o relógio do navegador, como no app e na extensão.
- O site não guarda regras no navegador.

## Pastas principais (`src/`)

- `routing/`: roteador próprio (caminhos, títulos, navegação e redirecionamento conforme a sessão).
- `ports/` e `adapters/`: contratos, sessão no navegador, login do Google pendente e leitura da configuração.
- `services/`: `createServices.ts`, o ponto de montagem das dependências da área com login.
- `login/`: passos do login, use cases do Google (`google/`) e textos de erro (`failures/`).
- `account/`: exclusão da conta (`deletion/`) e textos de erro da troca de senha (`password/`).
- `devices/`: textos dos aparelhos; `protection/` explica o estado por plataforma.
- `rules/`: lógica das regras sem React: leitura e agrupamento (`overview/`), montagem (`drafts/`), textos (`texts/`), espera (`changes/`) e erros (`failures/`).
- `session/`: fim da sessão por conta excluída ou login expirado, usado por todas as telas da conta.
- `hooks/`: estado das telas (`rules/`, `session/` e `interaction/` por tópico).
- `screens/`: `public/`, `access/` (login e cadastro) e `account/` (área logada, carregada à parte).
- `components/`: `layout/`, `forms/`, `feedback/` (diálogo, carregando e erro), `rules/` (`state/` diz se cada regra está livre agora), `schedule/` (faixa de 24 horas), `lock/` (cadeado fechado) e `phone/` (celular de exemplo da página inicial).
- `styles/`: só o que é do site. Cores, botões, campos, avisos e diálogos vêm de `@block-apps/design` ([docs/DESIGN.md](../../docs/DESIGN.md)).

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

## Aparelhos

O estado é o do último acesso do aparelho, e cada plataforma informa um campo:

| Plataforma | Campo | Significado |
| --- | --- | --- |
| Android | `adminActive` | proteção contra desinstalação. O serviço de acessibilidade, que faz os bloqueios, não é informado à API |
| Extensão | `incognitoAllowed` | permissão para funcionar em abas anônimas |
| iPhone | `adminActive` | autorização do Tempo de Uso, sem a qual nada é bloqueado |

O outro campo vem `null` porque não se aplica. `null` no campo da própria plataforma aparece como "não informada".

## Senha e exclusão da conta

- Conta que só entra com o Google não tem senha. Ela é reconhecida pelo `cognito:username` do ID token, que começa com `Google_`; a conta com senha vinculada ao Google mantém o formulário.
- A exclusão pede o e-mail da conta e confere com a sessão atual do navegador. Se a resposta se perder ou vier `401`, `DeleteOwnAccountUseCase` consulta `GET /deleted-accounts/:userId` antes de falar em falha. Sem confirmação, a tela diz que não sabe e que repetir é seguro.
- Com a conta excluída (inclusive um `410` com `account-deleted` nas regras ou na lista de aparelhos), o site abre `/conta-excluida` e encerra a sessão.

## Textos legais

A data de vigência fica em cada documento (`PrivacyPage.tsx` e `TermsPage.tsx`). Mude a data sempre que mudar o texto, e revise a política quando o sistema passar a guardar algo novo.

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
