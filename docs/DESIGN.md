# Design

Uma identidade para site, painel, extensão e aplicativo. Os valores vivem em `packages/design`; este arquivo diz quando usar cada um.

## Ideia

O bloqueio é um cadeado, em petróleo. O horário liberado é a **abertura**, em âmbar. A marca é um cadeado aberto com a fechadura em âmbar; a faixa do dia e a página de bloqueio usam o mesmo par de cores. No celular de exemplo da página inicial do site, app bloqueado tem cadeado fechado e app livre fica em âmbar, com a hora em que fecha.

## Princípios

1. **Calma.** Superfícies neutras, uma ação principal por tela, sem enfeite que não informe.
2. **Âmbar tem significado.** Só para horário liberado e para o que está mudando (espera, aviso). Nunca como cor de botão.
3. **O controle é da pessoa.** Diga o que está bloqueado, até quando e como sair. Sem culpa nem susto.
4. **Bloquear é rápido; desfazer é claro.** Ação destrutiva pede confirmação, nomeia o alvo e começa com o foco na opção segura.
5. **Estado honesto.** Carregando, vazio e erro são telas diferentes. Erro diz o que houve e oferece "Tentar de novo".

## Tokens

Fonte única em TypeScript: `packages/design/src`. O CSS (`css/tokens.css`) é gerado dela.

| Grupo | CSS | React Native |
| --- | --- | --- |
| Cores | `--color-ink`, `--color-primary` (claro e escuro) | `lightColors.ink`, `darkColors.ink` |
| Página de bloqueio | `--shut-field`, `--shut-opening` | `shutColors.field` |
| Espaço | `--space-xs` (4) a `--space-xxxl` (48) | `spacing.lg` |
| Raio | `--radius-control` (16), `--radius-card` (24), `--radius-pill` (botões no CSS) | `radius.card` |
| Texto | `--text-caption` (13) a `--text-hero` (44) | `fontSize.body` |
| Movimento | `--duration-quick`, `--duration-calm`, `--easing` | `motion.quick` |
| Toque | `--touch-target` (44) | `minimumTouchTarget` |

| Cor | Uso |
| --- | --- |
| `canvas`, `surface`, `sunken` | Fundo da página, cartões e listas, áreas recuadas |
| `ink`, `mutedInk` | Texto principal e secundário. Não use opacidade para clarear texto |
| `line`, `controlLine` | Divisória decorativa; borda de campo e botão (3:1) |
| `primary` | Ação principal, foco e item selecionado |
| `danger` | Erro e ação destrutiva |
| `blocked`, `opening` | Tempo bloqueado e tempo liberado |
| `*Soft` com `on*Soft` | Avisos e etiquetas, sempre em par |

`contrast.test.ts` calcula o contraste WCAG AA de cada par nos dois temas: 4,5:1 para texto e 3:1 para controles. Par novo entra no teste.

Para mudar um valor: edite `packages/design/src` e rode `pnpm --filter @block-apps/design tokens`.

**Tipografia.** Títulos, texto e controles em Figtree (19 kB, licença OFL, servida pelo próprio app). No aplicativo, só fonte do sistema.

**Sombra.** Não há: a profundidade vem de `surface` sobre `canvas` com `line`. Diálogos usam `backdrop`.

**Movimento.** Só para mostrar mudança de estado. `base.css` desliga tudo com `prefers-reduced-motion`.

## Componentes (CSS)

`import '@block-apps/design/styles.css'` traz tokens, base e estas classes:

| Classe | Quando usar |
| --- | --- |
| `.button` | A ação principal. Uma por tela ou diálogo |
| `.button--quiet` | Alternativa de mesmo contexto: Cancelar, Sair, Tentar de novo |
| `.button--text`, `.button--danger-text` | Ações em linhas de lista e atalhos |
| `.button--danger` | Só o passo final de uma ação destrutiva |
| `.field`, `.input`, `.check` | Rótulo sempre visível; placeholder é só exemplo |
| `.segmented` | De duas a três opções exclusivas, como abas ou rádio |
| `.notice` | Retorno na página: `--success`, `--warning`, `--danger` |
| `.empty`, `.skeleton` | Lista vazia e lista carregando |
| `.dialog` | `<dialog>` nativo com `showModal()`: criar, editar e confirmar |
| `.badge` | Estado curto ao lado de um nome |
| `.day-strip` | Faixa de 24 horas com os horários liberados |

A marca é `@block-apps/design/mark.svg`.

## Aplicativo (React Native)

- `createThemedStyles` (`apps/mobile/src/theme`) monta os estilos claro e escuro e devolve um hook que segue o `useColorScheme()`. Não use cor fixa em componente.
- Botão, campo e opção têm no mínimo 48 px de altura; os dias da semana, 44 px.
- `Button` tem três variantes: `primary`, `secondary` (com borda) e `danger` (só texto). Não há botão vermelho cheio: o passo final da ação destrutiva é um `Alert` do sistema.
- Estado é ícone com texto (`StatusBadge`), nunca só cor.
- A tela de bloqueio é nativa (`BlockScreenBuilder.kt`). As cores ficam em `res/values/colors.xml`, e `nativeColorsMatchDesign.test.ts` falha se elas divergirem de `shutColors`.

## Textos

- Português do Brasil, frases curtas, verbo no botão: "Bloquear site", não "Salvar".
- O mesmo nome do começo ao fim: "Excluir usuário" confirma com "Usuário excluído".
- "Espera", não "cooldown"; "verificação em duas etapas", não "MFA".
- Mensagem técnica do servidor nunca aparece: use `describeApiFailure` e `describeAuthenticationFailure`, de `packages/api`.

## Antes de abrir a PR

Veja a tela em 320, 375, 768 e 1280 px (popup: 380 px), no claro e no escuro. Confira ausência de rolagem horizontal, alvos de 44 px, foco visível e uso só com teclado.
