# @block-apps/design

Identidade visual do Block Apps: tokens em TypeScript e estilos em CSS, sem dependência de execução.

- `src/`: fonte única dos tokens (cores, escala, tipografia, movimento). O React Native importa daqui.
- `css/tokens.css`: **gerado** a partir de `src/`. Não edite à mão; mude `src/` e rode `pnpm --filter @block-apps/design tokens`. O teste falha se os dois ficarem diferentes.
- `css/`: estilos compartilhados por site, painel e extensão, um arquivo por tema.
- `fonts/`: Familjen Grotesk (latim, 19 kB), licença SIL OFL 1.1 em `OFL.txt`.
- `build/emitFontLicensePlugin.ts`: plugin do Vite que leva a licença da fonte para o pacote. Todo app que importa os estilos deve usá-lo.
- `assets/mark.svg`: a marca.

```ts
import '@block-apps/design/styles.css'
import { darkColors, lightColors, spacing } from '@block-apps/design'
```

O teste de contraste calcula WCAG AA de cada par de cores, nos dois temas.

Princípios e uso dos componentes: [docs/DESIGN.md](../../docs/DESIGN.md).
