# App Android e iOS (`@block-apps/mobile`)

Aplicativo React Native (Expo) com uma interface só e código nativo por plataforma: Kotlin no Android e Swift no iOS. Entra com Cognito, sincroniza as regras do servidor e entrega ao módulo nativo, que bloqueia mesmo sem rede.

## O que não faz

- Não decide regra de bloqueio nem valida mudanças: usa `packages/core` e o backend.
- Não chama as rotas de DNS do iPhone ainda. Palavras de busca, conteúdo adulto e aba anônima só valem no Android.
- O iOS está em validação, sem teste em aparelho ([docs/IOS.md](../../docs/IOS.md)).

## `src/`

- `ports/`: contratos neutros de plataforma (`blocker`, `protection`, `appchoice`, `groupselection`, `strictmode`, `device`, `disclosure`).
- `adapters/`: implementações. `blocker/android/` e `blocker/ios/` falam com o módulo nativo; `auth/`, `secure-store/` e `createMobileServices.ts` montam sessão, Cognito e repositórios HTTP.
- `services/`: `createServices.ts` junta tudo e `ServicesContext` entrega às telas.
- `hooks/`: estado das telas (`session/`, `rules/`, `device/`, `disclosure/`, `navigation/`).
- `components/` e `screens/`: interface (`screens/auth`, `screens/home`, `screens/account`).
- `theme/`: estilos claro e escuro a partir de `@block-apps/design`. Regras em [docs/DESIGN.md](../../docs/DESIGN.md).
- `schedule/`: conversão de hora e seletor nativo (`@react-native-community/datetimepicker`).
- `sync/` e `background/`: sincronização de regras, ao abrir o app e em tarefa de segundo plano.
- `disclosure/`: consentimento para a API de Acessibilidade (só Android). A tela `DisclosureScreen` aparece antes de abrir as configurações de acessibilidade e, com o serviço já ligado, sempre que o app abre ou volta sem aceite da versão atual. O texto fica em `adapters/blocker/android/accessibilityDisclosure.ts`: se mudar o que é lido ou para quê, atualize o texto e aumente `version` para pedir o aceite de novo.
- `rules/`, `strictmode/`, `errors/`, `device/`: montagem de regras, modo estrito do iOS, mensagens de erro e identidade do aparelho.

## `modules/app-blocker`

Módulo Expo com a mesma API nos dois sistemas.
- `src/`: a ponte TypeScript (`AppBlockerModule.ts`).
- `android/`: Kotlin. Serviço de acessibilidade, Device Admin, regras (`rules/`) e navegadores (`browsing/`). As classes de decisão não dependem de Android; só `browsing/screen/` lê a tela. As listas em Kotlin copiam `packages/core`, e `kotlinCatalogsMatchCore.test.ts` falha se divergirem.
- `ios/`: Swift. `BlockingCore/` é um pacote puro, testado em Linux; `Shared/` é compilado também nas extensões; `UseCases/`, `Picker/`, `Schedule/` e `Authorization/` ficam só no módulo.

## `targets/`

Extensões do iOS geradas por `@bacons/apple-targets`: `device-activity-monitor`, `shield-config` e `shield-action`. A pasta `_shared` é gerada por `pnpm sync:ios-shared` e não vai para o git.

## Comandos

```powershell
pnpm --filter @block-apps/mobile start
pnpm --filter @block-apps/mobile test
pnpm --filter @block-apps/mobile typecheck
pnpm --filter @block-apps/mobile android
pnpm --filter @block-apps/mobile ios
```

Copie `.env.example` para `.env` (`EXPO_PUBLIC_*`, do Terraform). Testes Kotlin: `pnpm exec expo prebuild --platform android --no-install` e depois `./gradlew :app-blocker:testDebugUnitTest` em `apps/mobile/android` (gerada pelo prebuild). Testes Swift: `swift test` em `modules/app-blocker/ios/BlockingCore`. Para regenerar o projeto iOS: `pnpm prebuild:ios`.

## Documentação

- [iOS (Screen Time API)](../../docs/IOS.md) e [pedido do entitlement](../../docs/IOS_ENTITLEMENT_REQUEST.md)
- [Convenções de código](../../docs/CONVENTIONS.md)
