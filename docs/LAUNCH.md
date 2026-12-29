# Lançamento em produção

Decisões, contas e tarefas para o primeiro lançamento. Registrado em 28/12/2026. Marque os itens conforme forem concluídos.

O repositório é público: use `<dominio>` aqui, e nunca coloque e-mail pessoal, ID de conta ou chave.

## Decisões

| Tema | Decisão |
| --- | --- |
| Plataformas | Android, extensão Chrome/Edge e extensão Firefox. O iPhone fica para depois |
| Site | Aplicação nova para usuários, além do painel admin |
| Funções do site | Gerenciar regras, ver aparelhos, gerenciar a conta e páginas públicas |
| Ambiente AWS | Produção separada do `dev` |
| Domínio | Já existe (`<dominio>`) |
| Cadastro | Aberto a qualquer pessoa |
| Login com Google | Entra no primeiro lançamento |
| Exclusão de conta | Na hora, sem período de espera |
| Bloqueios após a exclusão | App e extensão removem as regras salvas |
| Modos extras | Conteúdo adulto e aba anônima no primeiro lançamento; modo Instagram em uma atualização |
| Titular das contas das lojas | Pessoal |

## Situação de partida

- `main` no commit `9d3099c`: testes, typecheck e builds passam.
- API do `dev` no ar. O painel admin do `dev` responde 403, provavelmente por falta dos arquivos no bucket.
- GitHub sem variáveis, secrets ou environments. O `release.yml` nunca rodou.

## 1. Contas a criar

Use o mesmo e-mail em todas, ative a verificação em duas etapas e guarde os códigos de recuperação.

- [ ] **Google Play Console** (comece por esta)
  1. Acesse <https://play.google.com/console/signup> e escolha conta pessoal.
  2. Pague a taxa única (US$ 25 até onde se sabe; confira na tela) e envie os documentos pedidos.
  3. Reúna pelo menos 12 testadores com conta Google. Conta pessoal nova só publica depois de um teste fechado com 12 pessoas inscritas por 14 dias seguidos ([regra](https://support.google.com/googleplay/android-developer/answer/14151465)).
- [x] **Expo/EAS** (conta criada em 28/12/2026; falta o token)
  1. Crie a conta em <https://expo.dev/signup>.
  2. Gere o token e ligue o projeto (seção 5, "Ligar o projeto à EAS").
- [x] **Chrome Web Store** (conta criada e taxa paga em 28/12/2026)
  1. Acesse <https://chrome.google.com/webstore/devconsole>, aceite os termos e pague a taxa única (US$ 5; confira na tela).
  2. Escolha bem o e-mail: ele [não pode ser trocado depois](https://developer.chrome.com/docs/webstore/register).
  3. Ative a verificação em duas etapas, [obrigatória para publicar](https://developer.chrome.com/docs/webstore/program-policies/two-step-verification).
- [ ] **Microsoft Edge Add-ons** (gratuita; cadastro bloqueado pela verificação automática, falta pedir revisão ao suporte)
  1. Entre no Partner Center com conta Microsoft pessoal; conta de trabalho ou escola não serve ([passo a passo](https://learn.microsoft.com/en-us/microsoft-edge/extensions/publish/create-dev-account)).
  2. Escolha conta individual. O nome de publicador não muda depois.
- [x] **Firefox (AMO)** (conta criada em 28/12/2026): crie a conta em <https://addons.mozilla.org/developers/>.
- [ ] **Google Cloud** (login com Google; projeto criado, faltam os passos 2 e 3)
  1. Crie um projeto em <https://console.cloud.google.com/> e preencha a tela de consentimento OAuth.
  2. Crie um cliente OAuth do tipo aplicação web com a URL de retorno `https://<hosted_login_domain>/oauth2/idpresponse`. O domínio sai do Terraform de produção.
  3. Publique a tela de consentimento: em modo de teste, só testadores cadastrados entram.

Apple Developer só é necessária quando o iPhone entrar no plano (ver [IOS.md](IOS.md)).

## 2. AWS, GitHub e domínio

- [ ] Criar `infra/environments/production` com estado próprio e proteção contra exclusão. (Código pronto; falta aplicar.)
- [ ] Criar por Terraform o provedor OIDC e a role do GitHub Actions, restrita a este repositório. (Código pronto em `infra/github_access`; falta aplicar.)
- [x] Apontar o `release.yml` para `production`.
- [x] Passar as variáveis do SES no `release.yml`.
- [ ] Verificar `blockapps.<dominio>` no SES (código pronto; falta aplicar) e pedir a saída do sandbox, para enviar a qualquer endereço.
- [ ] Criar certificados ACM e registros DNS (código pronto; falta aplicar). Certificado de CloudFront fica em `us-east-1`.
- [ ] Criar o environment `production` no GitHub com revisor obrigatório e só a branch `main`.
- [ ] Cadastrar variáveis e secrets listados em [INFRA.md](INFRA.md).
- [ ] Ligar o alerta de orçamento (`budget_limit_usd`).

Endereços sugeridos: `blockapps.<dominio>` (site), `admin.blockapps.<dominio>` (painel) e `api.blockapps.<dominio>` (API).

## 3. Backend

- [x] Rota para o usuário excluir a própria conta: apaga regras, aparelhos e configurações no DynamoDB e o usuário no Cognito.
- [x] Rota para listar os aparelhos do usuário (`GET /devices`).
- [x] Resposta específica de "conta excluída", diferente de sessão expirada. Só ela pode limpar os bloqueios; sair da conta ou um `401` comum continuam mantendo as regras.

## 4. Site para usuários

- [x] Criar `apps/web` (Vite + React, mesmo padrão do painel), reutilizando `packages/api` e `packages/core`.
- [ ] Client próprio no Cognito, com retorno do login Google, e origem liberada no CORS da API. (Código pronto; falta aplicar.)
- [ ] Hospedagem em S3 + CloudFront e passo de deploy no `release.yml`. (Código pronto; falta aplicar e cadastrar `WEB_COGNITO_CLIENT_ID`, ver [INFRA.md](INFRA.md).)
- [x] Entrar, criar conta, confirmar e-mail e recuperar senha.
- [x] Regras: criar, editar e pedir remoção, com a mesma espera de segurança.
- [ ] Aparelhos: lista e estado.
- [ ] Conta: trocar senha e excluir.
- [x] Páginas públicas: apresentação, links das lojas, política de privacidade, termos e como excluir a conta.

## 5. Android

- [x] Workflow manual `android-release.yml`, que gera o AAB na EAS, e perfil `preview`, que gera APK para teste. O envio à Play Store é manual.
- [ ] Ligar o projeto à EAS e gerar o primeiro build (passo a passo abaixo, só o dono).
- [x] Botão de excluir conta no app e limpeza das regras depois da exclusão.
- [x] Trocar o aviso de acessibilidade por uma tela própria de divulgação e consentimento (código pronto; falta conferir em aparelho), exigida pela [política da Google](https://support.google.com/googleplay/android-developer/answer/10964491).
- [ ] Declaração de acessibilidade no Play Console. É o maior risco de reprovação.
- [ ] Teste em aparelho real com a API de produção, incluindo conteúdo adulto e aba anônima no Chrome e no Samsung Internet.
- [x] Textos e respostas da ficha, segurança dos dados, classificação indicativa e acessibilidade em [STORES.md](STORES.md).
- [ ] Resolver as pendências e os itens **[DONO]** do STORES.md (ícone, imagens, vídeo, e-mail, conta de teste) e preencher o Play Console.
- [ ] Teste fechado (12 pessoas, 14 dias) e pedido de acesso à produção.

### Ligar o projeto à EAS (uma vez, na sua máquina)

Rode em `apps/mobile`, no PowerShell, depois do deploy de produção da AWS.

1. Entre e crie o projeto:

   ```powershell
   npx eas-cli@16 login
   npx eas-cli@16 init
   ```

2. Copie o ID do projeto que o comando mostra. Ele também grava o ID e o nome da conta em `app.json`: desfaça com `git restore app.json`, porque o repositório é público.
3. Crie as quatro variáveis no ambiente `production` da EAS, em expo.dev > projeto > Environment variables, com visibilidade **Sensitive**. Com **Secret** a conferência do workflow falha. O build não herda variáveis do GitHub.

   | Variável na EAS | Valor |
   | --- | --- |
   | `EXPO_PUBLIC_API_URL` | o mesmo de `API_URL` no GitHub, com `https://` |
   | `EXPO_PUBLIC_COGNITO_USER_POOL_ID` | o mesmo de `COGNITO_USER_POOL_ID` |
   | `EXPO_PUBLIC_COGNITO_CLIENT_ID` | o mesmo de `EXTENSION_COGNITO_CLIENT_ID` (app e extensão usam o client `device`) |
   | `EXPO_PUBLIC_COGNITO_HOSTED_DOMAIN` | o mesmo de `COGNITO_HOSTED_DOMAIN`, sem `https://` |

   Não crie `EXPO_PUBLIC_STRICT_MODE_ENABLED`: é só do iOS. Esses valores vão dentro do app, então não são segredos de verdade.
4. Gere o APK de teste. Este primeiro build cria a chave de assinatura (responda sim quando a EAS perguntar), e sem ela o GitHub Actions falha:

   ```powershell
   $env:EAS_PROJECT_ID = '<id do projeto>'
   npx eas-cli@16 build --platform android --profile preview
   ```

   O APK usa a API de produção. Guarde uma cópia da chave com `npx eas-cli@16 credentials`.
5. No environment `production` do GitHub (seção 2), crie os secrets `EXPO_TOKEN` (expo.dev > Account settings > Access tokens) e `EAS_PROJECT_ID`.
6. Rode Actions > Android release na `main`. Se falhar sem criar build em expo.dev, confira o token, o ID e a chave do passo 4; o log público não traz o detalhe. Baixe o AAB em expo.dev e envie à faixa de teste fechado no Play Console.

## 6. Extensões

- [x] Limpar as regras quando a conta for excluída.
- [ ] Testar em navegador real o bloqueio de sites adultos e o fechamento de janelas anônimas (exige permitir a extensão no modo anônimo).
- [ ] Confirmar o ID do Firefox (`block-apps@block-apps.dev`) antes do primeiro envio; ele não muda depois.
- [ ] Testar o Firefox em navegador real, inclusive o login com Google.
- [x] Textos, justificativas de permissão e respostas de privacidade em [STORES.md](STORES.md).
- [ ] Incluir o ícone no pacote e corrigir a descrição do manifesto (STORES.md, seção 1). Sem o ícone a Chrome Web Store não aceita o envio.
- [ ] Enviar os pacotes às três lojas (ver [apps/extension/README.md](../apps/extension/README.md)).
- [ ] Cadastrar `EXTENSION_IDS` e `FIREFOX_REDIRECT_URLS` e refazer o deploy.

## 7. Validação final

- [ ] Login por senha e Google, cadastro e recuperação de senha em todos os clientes.
- [ ] Sair da conta no painel, no app e na extensão (issue #34).
- [ ] Regra criada no site chega ao Android e às extensões.
- [ ] Exclusão de conta apaga os dados e libera os bloqueios.
- [ ] Alarmes chegam por e-mail.

## Ordem

1. Criar as contas e reunir os testadores. Pedir a saída do sandbox do SES.
2. Infraestrutura de produção e rotas novas do backend.
3. Site e ajustes no app e nas extensões.
4. Teste fechado do Android e envio das extensões.
5. Validação final e lançamento.

## Perguntas em aberto

- [x] Onde o DNS de `<dominio>` é administrado? Cloudflare.
- [x] Os endereços sugeridos na seção 2 servem? Sim.
- [x] `dev` e produção ficam na mesma conta AWS? Sim, com estado separado.
- [ ] Qual e-mail público de suporte e privacidade vai aparecer nas lojas? Será um endereço em `<dominio>`; falta criar a caixa.
- [x] O app será gratuito? Sim.
- [x] Nome "Block Apps" e pacote `com.blockapps.mobile` são definitivos? Sim.
- [x] Qual o limite mensal de gasto na AWS para o alerta? US$ 10.
