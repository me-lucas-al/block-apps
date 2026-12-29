# Textos e respostas para as lojas

Material para colar na Google Play, Chrome Web Store, Edge Add-ons e Firefox (AMO). Conferido no código em 28/12/2026. Se o comportamento mudar, atualize este arquivo antes de enviar uma versão nova.

- **[DONO]** marca o que depende de decisão ou preenchimento do dono.
- `<dominio>` e `<email-de-suporte>` são preenchidos só no painel da loja: o repositório é público.
- Caminhos com `KT/` ficam em `apps/mobile/modules/app-blocker/android/src/main/java/expo/modules/appblocker/`.
- Os nomes dos campos podem mudar. Vale o que aparecer na tela da loja.

## 1. Pendências que impedem o envio

- [ ] **Ícone do app.** `apps/mobile/assets/icon.png` ainda é o ícone de exemplo do Expo; troque também os `android-icon-*.png`. **[DONO]** fornecer a arte.
- [ ] **Ícone da extensão.** O manifesto não declara `icons` (`apps/extension/manifest/chromeManifest.ts`) e o pacote não leva imagem. A Chrome Web Store [exige o ícone de 128x128 dentro do ZIP](https://developer.chrome.com/docs/webstore/images).
- [ ] **Descrição do manifesto.** Está "horarios", sem acento. Chrome e Edge usam esse texto como descrição curta; troque pelo da seção 3.
- [ ] **Páginas públicas.** `https://blockapps.<dominio>/privacidade` e `https://blockapps.<dominio>/excluir-conta` precisam estar no ar antes do envio.
- [ ] **Aviso de acessibilidade.** O aviso do app (`accessibilityDisclosure.ts`) e a descrição do serviço (`res/values/strings.xml`) não dizem que o serviço recebe o texto dos itens tocados em qualquer app. Inclua isso na tela nova, ou limite a leitura aos navegadores no código (`KT/service/AppBlockerAccessibilityService.kt`). Os textos daqui já dizem. Grave o vídeo da seção 5 só com a tela definitiva.
- [ ] **E-mail de suporte.** **[DONO]** criar a caixa.
- [ ] **Teste em aparelho e navegador reais.** O bloqueio nos navegadores do Android ainda não foi validado em aparelho (`docs/ROADMAP.md`, item 5). Sem esse teste, retire da descrição da Play os itens sobre pesquisas, sites adultos e abas anônimas.

## 2. Google Play: ficha

| Campo | Resposta |
| --- | --- |
| Nome | Block Apps |
| Categoria | Produtividade (**[DONO]** confirmar) |
| Preço e anúncios | Gratuito, sem anúncios, sem compras |
| E-mail | `<email-de-suporte>` |
| Site | `https://blockapps.<dominio>` |
| Política de privacidade | `https://blockapps.<dominio>/privacidade` |
| Exclusão de conta | `https://blockapps.<dominio>/excluir-conta` |

**Descrição curta** (até 80 caracteres):

```text
Bloqueie apps e buscas que distraem, sempre ou fora dos horários que você define
```

**Descrição completa** (até 4.000 caracteres):

```text
O Block Apps ajuda você a manter distância dos apps e das buscas que tiram o seu foco. Você escolhe o que bloquear e quando. O app cuida do resto.

O QUE VOCÊ PODE FAZER
• Bloquear apps instalados no aparelho, o tempo todo ou fora dos horários que você liberar.
• Bloquear pesquisas com palavras ou frases que você escolher, no Google Chrome e no Samsung Internet.
• Bloquear sites adultos conhecidos e pesquisas com palavras adultas.
• Bloquear abas anônimas no Google Chrome.
• Levar as palavras e as proteções também para a extensão de navegador, com a mesma conta.

PENSADO PARA O MOMENTO DE IMPULSO
Ao pedir a remoção de um bloqueio, ele continua valendo por um tempo de espera, que por padrão é de 24 horas. Você pode cancelar o pedido nesse período.

Se quiser, ative a proteção contra desinstalação. Ela usa o administrador do dispositivo do Android e pede que você a desative antes de desinstalar o app. Você pode desativá-la quando quiser nas configurações do Android.

SERVIÇO DE ACESSIBILIDADE
O Block Apps usa a API de Acessibilidade do Android para saber qual app está aberto e, nos navegadores, ler a barra de endereço e identificar abas anônimas. Para reconhecer o botão de nova aba anônima, o serviço também recebe o texto dos itens tocados na tela, em qualquer app. Isso serve só para aplicar os bloqueios que você escolheu. O que é lido na tela não é guardado nem enviado para fora do aparelho. O bloqueio só funciona com esse serviço ativado, e você decide se quer ativá-lo.

O QUE VOCÊ PRECISA SABER
• É preciso criar uma conta com e-mail e senha ou entrar com o Google.
• As regras já baixadas continuam valendo sem internet.
• Com as proteções de conteúdo adulto ou aba anônima ligadas, navegadores sem suporte ficam bloqueados por inteiro. O bloqueio de aba anônima também bloqueia o Samsung Internet.
• Se você bloquear só palavras de busca, elas valem no Google Chrome e no Samsung Internet. Outros navegadores não são verificados.
• Uma aba anônima que já estava aberta pode não ser detectada, e o botão de nova aba anônima só é reconhecido em português, inglês e espanhol.
• Pesquisas feitas dentro do app do Google não são verificadas.
• Nenhum bloqueador é infalível. O Block Apps é um apoio para os seus hábitos, não uma garantia.

SUA CONTA
O app é gratuito e não tem anúncios. Você pode excluir a conta no próprio app: suas regras são apagadas e os bloqueios são liberados.
```

| Afirmação | Onde conferir |
| --- | --- |
| Bloqueia apps, sempre ou por horário | `KT/rules/evaluation/BlockDecider.kt`, `RuleEvaluator.kt` |
| Palavras de busca no Chrome e no Samsung Internet | `KT/browsing/browser/SupportedBrowsers.kt`, `KT/browsing/search/SearchEngines.kt` |
| Conteúdo adulto por lista e palavras | `KT/browsing/adult/`, `KT/browsing/decision/BrowsingDecider.kt` |
| Aba anônima; Samsung Internet e outros navegadores bloqueados por inteiro | `KT/browsing/decision/BrowsingDecider.kt` (`isBrowserUnsupported`) |
| Espera de 24 horas | `packages/backend/src/storage/dynamodb/settings/DynamoCooldownSettingsStore.ts` |
| Proteção contra desinstalação | `KT/admin/DeviceAdminGateway.kt` |
| Nada lido na tela é guardado ou enviado | `KT/browsing/screen/`, `KT/service/AppBlockerAccessibilityService.kt`; o log só leva o tipo da falha (`KT/failures/AccessibilityFailures.kt`) |
| Funciona sem internet | `KT/rules/storage/RuleStore.kt` |
| Exclusão no app | `apps/mobile/src/components/home/HomeHeader.tsx` |
| Limites de aba anônima, idioma e app do Google | `docs/ROADMAP.md`, item 5 |

**Não prometa no Android:** bloqueio de sites escolhidos pelo usuário. Regras `site` não são aplicadas no aparelho (`apps/mobile/src/adapters/blocker/android/rules/toNativeRulesJson.ts`), só na extensão.

## 3. Extensões: ficha

**Descrição curta** (Chrome e Edge a leem do manifesto; Chrome aceita até 132 caracteres). Serve também como resumo do Firefox (até 250):

```text
Bloqueia sites e buscas por palavras proibidas, sempre ou fora dos horários permitidos.
```

**Descrição completa** (Chrome, Edge e Firefox; a Edge exige pelo menos 250 caracteres):

```text
O Block Apps bloqueia os sites e as buscas que tiram o seu foco. Você escolhe o que bloquear e quando.

O QUE VOCÊ PODE FAZER
• Bloquear sites, com os subdomínios, o tempo todo ou fora dos horários que você liberar.
• Bloquear pesquisas com palavras ou frases escolhidas por você em buscadores como Google, Bing, DuckDuckGo, Yahoo e YouTube.
• Bloquear sites adultos conhecidos e pesquisas com palavras adultas.
• Fechar janelas anônimas, se você permitir a extensão no modo anônimo.
• Usar as mesmas palavras e proteções no app Android, com a mesma conta.

PENSADO PARA O MOMENTO DE IMPULSO
Ao pedir a remoção de um bloqueio, ele continua valendo por um tempo de espera, que por padrão é de 24 horas. Você pode cancelar o pedido nesse período.

PRIVACIDADE
A extensão compara os endereços que você abre com as suas regras dentro do navegador. Os endereços visitados não são guardados nem enviados. A conta guarda seu e-mail, suas regras e o estado de cada aparelho.

O QUE VOCÊ PRECISA SABER
• É preciso criar uma conta com e-mail e senha ou entrar com o Google.
• O modo anônimo só é protegido se você permitir a extensão nele, nas configurações do navegador.
• A extensão pode ser desativada ou removida pelo navegador a qualquer momento. Ela é um apoio para os seus hábitos, não uma garantia.
• É gratuita e não tem anúncios. Você pode excluir a conta na própria extensão.
```

| Afirmação | Onde conferir (`apps/extension/`) |
| --- | --- |
| Sites e subdomínios | `src/blocking/buildRedirectRules.ts`, `findTabsOnBlockedSites.ts` |
| Buscadores | `packages/core/src/keywords/search-engines/searchEngines.ts` |
| Conteúdo adulto | `src/blocking/adult/AdultSiteNavigationGuard.ts` |
| Janelas anônimas | `src/blocking/private-browsing/PrivateWindowsCloser.ts` |
| Endereço comparado só no navegador | `src/blocking/keywords/SearchNavigationGuard.ts`; o envio se resume a regras e estado (`src/device/DeviceStatusReporter.ts`) |
| Exclusão na extensão | `src/popup/components/account/DeleteAccountButton.tsx` |

| Loja | Categoria | Outros campos |
| --- | --- | --- |
| Chrome | Fluxo de trabalho e planejamento, ou a mais próxima (**[DONO]**) | Site, suporte e privacidade |
| Edge | Produtividade (**[DONO]**) | "Mature content": não. Termos de busca: bloquear sites; foco; produtividade; bloqueador de sites |
| Firefox | A mais próxima de produtividade (**[DONO]**) | Listado; anexar o código-fonte ([README da extensão](../apps/extension/README.md)); **[DONO]** licença |

## 4. Permissões

### Extensão (Chrome, Edge e Firefox)

Fonte: `apps/extension/manifest/chromeManifest.ts` e `firefoxManifest.ts`.

**Finalidade única:**

```text
Bloquear os sites e as pesquisas que o próprio usuário escolheu, sempre ou fora dos horários que ele liberou.
```

| Permissão | Justificativa para colar | Código |
| --- | --- | --- |
| `declarativeNetRequest` | Redireciona para a página de bloqueio da extensão os sites que o usuário bloqueou. As regras são criadas no navegador a partir da lista do usuário. | `src/adapters/chrome/browser/ChromeDynamicRulesPort.ts` |
| `webNavigation` | Detecta quando uma aba abre um resultado de pesquisa ou um site adulto, para aplicar os bloqueios de palavras e de conteúdo adulto. O endereço é analisado no navegador e não é guardado nem enviado. | `src/background/searchNavigationListeners.ts`, `protectionListeners.ts` |
| `storage` | Guarda no navegador a sessão, as regras e um identificador aleatório do aparelho, para o bloqueio funcionar sem conexão. | `src/adapters/chrome/storage/` |
| `alarms` | Reaplica as regras a cada minuto, por causa dos horários, e busca regras novas a cada cinco minutos. | `src/background/listeners.ts` |
| `identity` | Abre a janela de login com o Google quando o usuário escolhe essa opção. | `src/adapters/chrome/identity/extensionGoogleAuth.ts` |
| Acesso a todos os sites (`<all_urls>`) | O usuário pode bloquear qualquer site, então a lista não é conhecida antes. O acesso serve para redirecionar o site bloqueado e encontrar abas já abertas nele. A extensão não lê nem altera o conteúdo das páginas. | `src/blocking/OpenTabsBlocker.ts`, `ChromeOpenTabsPort.ts` |

**Código remoto:** não. Todo o código vai no pacote; a extensão só troca dados com a API e com o serviço de login.

### Android

Fontes: `modules/app-blocker/android/src/main/AndroidManifest.xml`, o manifesto gerado por `expo prebuild` e os manifestos das bibliotecas. O pacote final ainda não foi compilado: compare com a lista do Play Console.

| Permissão | Justificativa |
| --- | --- |
| Serviço de acessibilidade (`BIND_ACCESSIBILITY_SERVICE`) | Saber qual app está aberto e aplicar os bloqueios (seção 5) |
| Administrador do dispositivo (`BIND_DEVICE_ADMIN`) | Opcional. Exige desativar a proteção antes de desinstalar. Não pede nenhuma política (`res/xml/app_blocker_device_admin.xml`): não apaga dados nem bloqueia a tela |
| Consulta de apps (`<queries>`) | Listar os apps que abrem pela tela inicial, para o usuário escolher, e reconhecer navegadores. Não usa `QUERY_ALL_PACKAGES` |
| `INTERNET`, `ACCESS_NETWORK_STATE` | Entrar na conta e sincronizar regras |
| `RECEIVE_BOOT_COMPLETED`, `WAKE_LOCK`, `FOREGROUND_SERVICE` | Vêm das bibliotecas de tarefa em segundo plano, usadas para sincronizar regras (`src/background/`) |
| `USE_BIOMETRIC`, `USE_FINGERPRINT` | Vêm do `expo-secure-store`, que guarda a sessão. O app não pede biometria |
| `SYSTEM_ALERT_WINDOW`, `VIBRATE`, `READ_EXTERNAL_STORAGE`, `WRITE_EXTERNAL_STORAGE` | Vêm do modelo do Expo; o código do app não as usa |

**[DONO] decidir:** retirar as quatro últimas com `android.blockedPermissions` em `app.json`. `SYSTEM_ALERT_WINDOW` chama atenção na revisão. Teste em aparelho depois, porque o serviço abre a tela de bloqueio em segundo plano.

## 5. Declaração da API de Acessibilidade

[Regras da Google](https://support.google.com/googleplay/android-developer/answer/10964491). O app **não** é ferramenta de acessibilidade: não declare `isAccessibilityTool` (o serviço não declara, ver `res/xml/app_blocker_accessibility_config.xml`).

| Pergunta | Resposta |
| --- | --- |
| É ferramenta de acessibilidade? | Não |
| Finalidade | Funcionalidade do app |
| Coleta ou compartilha dados pessoais por essa API? | Não. O que é lido fica na memória e não sai do aparelho |

**Por que o app usa a API:**

```text
O Block Apps bloqueia os apps e as pesquisas que o próprio usuário escolheu. A API de Acessibilidade é usada para:
1. saber qual app está em primeiro plano e, se ele estiver bloqueado, voltar à tela inicial e mostrar o aviso de bloqueio;
2. no Google Chrome e no Samsung Internet, ler a barra de endereço para reconhecer pesquisas com palavras bloqueadas e sites adultos, quando o usuário ativa essas regras;
3. reconhecer a abertura de abas anônimas, quando o usuário ativa esse bloqueio. Para isso o serviço recebe o texto dos itens tocados na tela, em qualquer app, e só age se for o botão de aba anônima de um navegador.
Nos navegadores, o serviço abre uma página em branco no lugar da página bloqueada, ou volta à tela inicial se o navegador não tiver suporte. O app em primeiro plano também é conferido a cada 30 segundos, por causa dos horários.
As ações seguem regras fixas criadas pelo usuário. O texto lido é comparado na memória do aparelho e descartado: não é guardado, enviado nem compartilhado. O app não digita nem altera configurações pelo usuário, e não usa a API para impedir a desinstalação. O usuário vê um aviso separado, aceita e ativa o serviço nas configurações do Android, e pode desativá-lo quando quiser.
```

Base: `KT/service/AppBlockerAccessibilityService.kt`, `KT/browsing/screen/` e `apps/mobile/src/adapters/blocker/android/accessibilityDisclosure.ts`.

**Vídeo [DONO]**, em aparelho real, com legenda:

1. Abrir o app e entrar com a conta de teste.
2. Mostrar o aviso inteiro, devagar, sem cortes.
3. Recusar e mostrar como chegar ao aviso de novo.
4. Aceitar e ativar o serviço nas configurações.
5. Abrir um app bloqueado e mostrar a tela de bloqueio; repetir com uma pesquisa bloqueada no Chrome.

**Risco:** a proteção contra desinstalação usa o administrador do dispositivo, não a acessibilidade, mas o revisor pode questionar os dois juntos. Se houver reprovação, publicar sem ela é o plano B.

## 6. Google Play: segurança dos dados

| Pergunta | Resposta |
| --- | --- |
| Coleta ou compartilha dados? | Coleta |
| Criptografia em trânsito? | Sim. O workflow recusa `EXPO_PUBLIC_API_URL` sem `https`, e o login usa sempre `https` |
| Formas de criar conta | E-mail e senha; Google (OAuth) |
| O usuário pode pedir a exclusão? | Sim, no app e em `https://blockapps.<dominio>/excluir-conta` |
| Compartilha com terceiros? | Não. A AWS processa os dados em nome do app |

Marque **coletado**, **não compartilhado** e **não efêmero** em todos os tipos abaixo:

| Tipo | O que é | Obrigatório? | Finalidade | Código |
| --- | --- | --- | --- | --- |
| Endereço de e-mail | Login da conta | Sim | Funcionalidade, gerenciamento da conta | `packages/api/src/auth/cognito/CognitoAccountOps.ts` |
| IDs do usuário | ID interno da conta | Sim | Funcionalidade, gerenciamento da conta, segurança | `docs/BACKEND.md`, "Modelo de dados" |
| IDs do dispositivo ou outros | ID gerado pelo app, enviado com o estado da proteção | Sim | Funcionalidade | `apps/mobile/src/device/` |
| Apps instalados | Só os apps que o usuário escolhe bloquear. A lista completa fica no aparelho | Opcional | Funcionalidade | `KT/system/InstalledApps.kt`, `apps/mobile/src/rules/buildAppRule.ts` |
| Outro conteúdo gerado pelo usuário | Palavras bloqueadas e horários | Opcional | Funcionalidade | `apps/mobile/src/rules/buildKeywordRule.ts` |

**Não marque:** histórico de navegação, histórico de pesquisa, localização, contatos, fotos, mensagens, dados financeiros, saúde e relatórios de falha. O app não tem SDK de anúncios, análise ou falhas (`apps/mobile/package.json`).

**Escreva na política de privacidade:**

- A API registra IP, navegador ou aparelho (user agent) e ID da conta por 30 dias (`infra/modules/api/gateway.tf`, `variables.tf`).
- Depois da exclusão, cópias de segurança ficam por até 35 dias, e um marcador com o ID aleatório da conta e a data fica sem prazo (`docs/BACKEND.md`, "Exclusão de conta").
- O login com Google pede e-mail e perfil básico; o cadastro guarda o e-mail (`infra/modules/auth/clients.tf`).

**[DONO]** confirmar se o registro de IP exige outra marcação no formulário.

## 7. Práticas de privacidade das extensões

Vale para a Chrome Web Store e, com os mesmos campos, para a Edge. Confira os rótulos na tela.

| Categoria | Marcar? | Motivo |
| --- | --- | --- |
| Informações de identificação pessoal | Sim | E-mail da conta |
| Informações de autenticação | Sim | Login por senha e tokens da sessão |
| Localização | **[DONO]** Sim, se o rótulo citar endereço IP | A API registra o IP por 30 dias |
| Histórico da Web | Não | Os endereços são analisados no navegador e não são coletados |
| Atividade do usuário, conteúdo de sites | Não | Não registra cliques nem lê páginas |
| Saúde, finanças, comunicações pessoais | Não | Não trata esses dados |

As três certificações podem ser marcadas: os dados não são vendidos, não têm uso fora da finalidade única e não servem para análise de crédito.

**Firefox:** o manifesto já declara `authenticationInfo` e `personallyIdentifyingInfo` (`manifest/firefoxManifest.ts`).

**Política de privacidade:** `https://blockapps.<dominio>/privacidade`. Diga também que os endereços abertos são analisados só no navegador.

## 8. Classificação indicativa e público

| Pergunta (Play, questionário IARC) | Resposta |
| --- | --- |
| Categoria | Utilitário ou produtividade |
| Violência, sexo, linguagem imprópria, drogas, jogos de azar | Não. O app bloqueia conteúdo adulto e não o exibe |
| Usuários interagem ou trocam conteúdo? | Não |
| Compartilha a localização do usuário? | Não |
| Compras digitais? | Não |
| Navegador ou buscador? | Não |

A classificação sai do questionário; não a prometa na ficha. **[DONO]** público-alvo: a sugestão é 18 anos ou mais, porque incluir crianças ativa a política para famílias e o app não foi feito para elas.

## 9. Imagens **[DONO]**

Use uma conta de teste, sem e-mail real nem ícones de terceiros em destaque.

| Loja | Imagem | Tamanho | Obrigatória? |
| --- | --- | --- | --- |
| Play | Ícone | 512x512, PNG de 32 bits, até 1 MB | Sim |
| Play | Recurso gráfico | 1024x500, JPEG ou PNG sem transparência | Sim |
| Play | Capturas de celular | 2 a 8, de 320 a 3840 px por lado; prefira 4 em 1080x1920 | Sim |
| Chrome | Ícone, também dentro do ZIP | 128x128 PNG, arte de 96x96 | Sim |
| Chrome | Capturas | 1 a 5, 1280x800 | Sim |
| Chrome | Bloco promocional pequeno | 440x280 | Opcional |
| Chrome | Letreiro | 1400x560 | Opcional |
| Edge | Logotipo | 300x300 (mínimo 128x128) | Sim |
| Edge | Capturas | Até 6, 1280x800 | Opcional |
| Edge | Blocos promocionais | 440x280 e 1400x560 | Opcional |
| Firefox | Ícone | 64x64 | Recomendado |
| Firefox | Capturas | 1280x800 | Recomendado |

Capturas de 1280x800 servem às três extensões. Sugestão: lista de regras, regra com horário, página de bloqueio, proteções. No app: lista de regras, novo bloqueio, proteções e tela de bloqueio.

Fontes: [Play](https://support.google.com/googleplay/android-developer/answer/9866151), [Chrome](https://developer.chrome.com/docs/webstore/images), [Edge](https://learn.microsoft.com/en-us/microsoft-edge/extensions/publish/publish-extension), [Firefox](https://extensionworkshop.com/documentation/develop/create-an-appealing-listing/).

## 10. Notas para o revisor

**[DONO]** crie uma conta de teste com e-mail e senha, já confirmada. No painel admin, defina a espera dela como `0` hora para o revisor ver a remoção acontecer. Coloque a senha só no campo da loja.

**Google Play:**

```text
Conta de teste: <email-de-teste> / <senha-de-teste>
1. Entre com e-mail e senha.
2. Em "Serviço de acessibilidade", toque em "Ativar", leia o aviso, aceite e ative o Block Apps nas configurações do Android.
3. Toque em "Bloquear app ou palavra", escolha um app, deixe em "Sempre" e toque em "Bloquear".
4. Abra o app escolhido: aparece a tela "Bloqueado".
5. Crie um bloqueio de palavra e pesquise por ela no Google Chrome: a pesquisa é bloqueada.
6. "Proteção contra desinstalação" é opcional. Para desinstalar depois de ativá-la, desative o Block Apps nos apps de administrador do dispositivo, nas configurações do Android.
7. Para excluir a conta, toque em "Excluir conta" na tela inicial.
Nesta conta a espera para remover bloqueios é zero; o padrão é 24 horas. A remoção pode levar alguns minutos para chegar ao aparelho.
```

**Chrome, Edge e Firefox:**

```text
Conta de teste: <email-de-teste> / <senha-de-teste>
1. Abra o popup da extensão e entre com e-mail e senha.
2. Na aba "Sites", adicione example.com com "Bloquear sempre".
3. Abra https://example.com: a página de bloqueio aparece.
4. Na aba "Palavras de busca", adicione uma palavra e pesquise por ela no Google: a pesquisa é bloqueada.
5. Para testar o bloqueio de aba anônima, permita a extensão no modo anônimo, ligue "Bloquear aba anônima" e abra uma janela anônima: ela é fechada.
6. No Firefox, se o popup avisar que falta acesso aos sites, clique em "Conceder acesso".
Nesta conta a espera para remover bloqueios é zero; o padrão é 24 horas. A remoção pode levar alguns minutos.
```

No Firefox, acrescente as instruções de build do [README da extensão](../apps/extension/README.md).
