# Infraestrutura (Terraform)

Toda a infraestrutura AWS vive em `infra/` e só é criada ou alterada por Terraform.

```
infra/
  bootstrap/              bucket S3 do estado (aplicado uma vez, com estado local)
  modules/data            tabela DynamoDB
  modules/auth            Cognito: user pool, grupos, clients, Google, primeiro admin, PreSignUp e e-mails de código (CustomMessage)
  modules/lambda_function uma função Lambda com a própria role, logs e tracing
  modules/api             Lambdas (api, admin, account, dns, scheduler), API Gateway HTTP, alarmes e scheduler
  modules/static_site     hospedagem estática do painel e do site de usuários (S3 privado + CloudFront com OAC e CSP)
  modules/certificate     certificado ACM validado por DNS na Cloudflare
  modules/email           domínio remetente no SES, com DKIM, SPF e DMARC na Cloudflare
  github_access           provedor OIDC e role que o GitHub Actions usa no deploy
  environments/dev        ambiente de desenvolvimento
  environments/production ambiente de produção, com domínio próprio e estado separado
```

## Pré-requisitos

- [Terraform](https://developer.hashicorp.com/terraform/install) **1.11 ou mais novo** (o bloqueio de estado por arquivo `use_lockfile` exige 1.11).
- Credenciais AWS na sessão (por exemplo `aws login` ou `aws sso login`). O AWS CLI serve só para autenticar; nenhum recurso é criado com ele.
- Pacote da API gerado antes do `plan`: `pnpm --filter @block-apps/backend package`. Sem ele o `plan` falha com a mensagem "O pacote ... não existe". O `validate` não precisa do pacote.

## Validar sem tocar na AWS

```powershell
cd infra/environments/dev
terraform init -backend=false
terraform validate
terraform fmt -recursive -check ..\..
```

No CI (`terraform` em `.github/workflows/ci.yml`), também rodam `tflint --recursive` (com `infra/.tflint.hcl` e plugin `aws`) e `trivy config --ignorefile infra/.trivyignore.yaml --severity HIGH,CRITICAL --exit-code 1 infra/` (que ignora apenas exceções documentadas de custo/arquitetura: CMK em S3/SNS e WAF no CloudFront).

## Primeiro uso

1. **Estado remoto** (uma vez):

   ```powershell
   cd infra/bootstrap
   terraform init
   terraform apply -var state_bucket_name=<nome-unico-do-bucket>
   ```

2. **Ambiente dev**:

   ```powershell
   cd infra/environments/dev
   Copy-Item backend.hcl.example backend.hcl             # coloque o nome do bucket
   Copy-Item terraform.tfvars.example terraform.tfvars   # e-mail do administrador, prefixo do domínio e IDs da extensão
   terraform init -backend-config=backend.hcl
   terraform plan -out plan.tfplan
   terraform apply plan.tfplan
   ```

   Rode os comandos dentro de `environments/dev`: o caminho do pacote da Lambda é relativo a essa pasta.

3. O primeiro administrador recebe por **e-mail** o convite do Cognito, com a senha temporária (válida por 3 dias, troca obrigatória no primeiro acesso). Nenhuma senha passa pelo estado do Terraform nem pelo terminal.

`backend.hcl`, `terraform.tfvars`, planos e estado **não** vão para o git (estão no `.gitignore`).

## Ambiente de produção

Fica na mesma conta AWS do `dev`, com estado (`block-apps/production/terraform.tfstate`) e nomes de recursos separados. A proteção contra exclusão está sempre ligada. Endereços, a partir de `root_domain`:

| Uso | Endereço |
| --- | --- |
| Site de usuários e remetente de e-mail | `blockapps.<dominio>` |
| Painel | `admin.blockapps.<dominio>` |
| API | `api.blockapps.<dominio>` |

O repositório é público: o domínio, a zona e os e-mails ficam só em `terraform.tfvars` ou em variáveis `TF_VAR_*`.

1. Na Cloudflare, crie um token de API com a permissão **Zone > DNS > Edit** restrita à zona do domínio e coloque-o na sessão: `$env:CLOUDFLARE_API_TOKEN = '...'`.
2. Prepare e aplique:

   ```powershell
   pnpm --filter @block-apps/backend package
   cd infra/environments/production
   Copy-Item backend.hcl.example backend.hcl             # mesmo bucket do dev
   Copy-Item terraform.tfvars.example terraform.tfvars   # domínio, zona e e-mails
   terraform init -backend-config=backend.hcl
   terraform plan -out plan.tfplan
   terraform apply plan.tfplan
   ```

3. No console do SES, espere o domínio `blockapps.<dominio>` aparecer como verificado. Rode outro `terraform plan`: ele deve sair sem mudanças.
4. Peça a saída do sandbox do SES em `sa-east-1`, a única região que o Cognito de São Paulo usa ([regras da AWS](https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-email.html)). Só depois da aprovação ligue `send_email_with_ses = true`. Até lá o Cognito usa o remetente padrão, com cerca de 50 e-mails por dia.

O endereço padrão da API (`execute-api`) fica desligado em produção: só `api.blockapps.<dominio>` responde. O perfil de DNS do iPhone também fica desligado, porque o iPhone não entra neste lançamento.

Os registros da Cloudflare ficam sem proxy (`proxied = false`): o certificado é da AWS, e o proxy quebraria a validação e o TLS da API.

## Site de usuários e painel

O módulo `static_site` é usado duas vezes, como `module.admin_site` (painel) e `module.web_site` (site de `apps/web`). O `site_name` entra no nome do bucket e da política de cabeçalhos. O painel informa `origin_access_control_name` para manter o nome `<prefixo>-site-oac` com que já foi criado: não remova esse valor.

- **Client próprio.** O site usa o client `<prefixo>-web` do Cognito: sem segredo, code + PKCE, com os mesmos provedores do app. O retorno do Google é `<origem>/entrar/google` e o logout é `<origem>/`. As origens vêm de `web_site_origins`, no módulo `auth`.
- **Dev.** O site do `dev` usa o endereço do CloudFront. `http://localhost:5174` também entra no client e no CORS; em produção, não.
- **CSP.** O `connect-src` libera só o próprio site, a API, o domínio hospedado do Cognito (Google e revogação de token) e `https://cognito-idp.<região>.amazonaws.com` (login por senha, cadastro e TOTP). Sem a última origem o navegador bloqueia o login por senha.
- **Outputs.** `site_url`, `site_bucket_name`, `site_distribution_id` e `web_client_id`.

## Depois do primeiro acesso do administrador

O usuário inicial e a participação no grupo têm `prevent_destroy`: limpar `initial_admin_email` sem cuidado faria o Terraform tentar apagar a conta, e o `plan` falha de propósito. Para entregar a conta ao uso normal, deixe o Terraform esquecê-la sem apagar:

```hcl
removed {
  from = module.auth.aws_cognito_user_in_group.initial_admin
  lifecycle { destroy = false }
}

removed {
  from = module.auth.aws_cognito_user.initial_admin
  lifecycle { destroy = false }
}
```

e só então limpe `initial_admin_email`.

## E-mails de cadastro e de senha

A função `<prefixo>-custom-message` escreve os e-mails de código do cadastro, do reenvio e da troca de senha. Ela só é criada e ligada ao user pool quando o envio é pelo SES, porque o Cognito só aceita assunto e HTML próprios nesse caso: em produção, `send_email_with_ses = true` (variável `SEND_EMAIL_WITH_SES` do environment); no `dev`, `ses_identity_arn` preenchido. Sem isso, seguem os e-mails padrão do Cognito.

O logo é o arquivo `email-mark.png` do site, gerado por `node packages/design/scripts/renderBrandIcons.mjs`. Publique o site num release anterior ao que liga o envio, ou o e-mail chega sem a imagem (o nome "Block Apps" continua). Ao desligar o envio, confira no `plan` que o user pool é atualizado antes de a função ser apagada. Os demais e-mails (convite de administrador e verificação de atributo) continuam com o texto do Cognito.

## Login com Google

Crie as credenciais OAuth no Google Cloud e informe o ID em `google_client_id` no `terraform.tfvars`. A **chave secreta** vai por variável de ambiente, nunca em arquivo: `$env:TF_VAR_google_client_secret = '...'`. A URL de callback autorizada no Google é `https://<hosted_login_domain>/oauth2/idpresponse`.

Contas do Google e contas com senha são vinculadas pelo gatilho **PreSignUp** quando o e-mail do Google já está verificado (`AdminLinkProviderForUser`), evitando contas duplicadas e tomada de conta. O login Google está habilitado no app e na extensão (OAuth code + PKCE); o painel entra só por e-mail, senha e TOTP. Ver "Administrador e login com Google" em `docs/BACKEND.md`.

## Deploy de produção pelo GitHub

O `release.yml` só roda por disparo manual, aplica `infra/environments/production` e usa o environment `production`. **Os logs do Actions são públicos**: por isso o plano aparece só como lista de recursos e ações, sem valores, e os dados pessoais ficam em secrets. As mensagens de erro do Terraform ainda vão para o log; o GitHub mascara os secrets que aparecerem com o texto exato.

### 1. Acesso do GitHub à AWS (uma vez, na sua máquina)

```powershell
cd infra/github_access
Copy-Item backend.hcl.example backend.hcl   # mesmo bucket de estado
terraform init -backend-config=backend.hcl
terraform plan -var state_bucket_name=<bucket-do-estado> -out plan.tfplan
terraform apply plan.tfplan
```

Cria o provedor OIDC e a role `block-apps-github-release`, que só aceita o environment `production` deste repositório. A AWS permite um único provedor OIDC do GitHub por conta: se já existir, importe-o com `terraform import aws_iam_openid_connect_provider.github <arn>`.

- O repositório usa o [formato imutável do `sub`](https://docs.github.com/en/actions/reference/security/oidc), com os IDs do dono e do repositório. Confira com `gh api repos/<dono>/<repo>/actions/oidc/customization/sub`.
- A role não altera a si mesma nem lê o estado do `dev`. Cognito, API Gateway, SES, ACM e CloudFront usam identificadores gerados, então nesses serviços ela alcança também os recursos do `dev`. A entrega de logs do API Gateway vale para a conta inteira. Ela também cria roles `block-apps-production-*`, o que na prática permite ampliar os próprios poderes. A proteção é o revisor obrigatório.

### 2. Environment `production`

Em Settings > Environments > `production`:

- **Required reviewers:** quem aprova cada deploy. **Deployment branches:** só `main`. Configure os dois antes de criar os secrets.
- **Secrets:** `AWS_ROLE_ARN` (output `release_role_arn`), `TF_STATE_BUCKET`, `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ZONE_ID`, `ROOT_DOMAIN`, `INITIAL_ADMIN_EMAIL`, `ALARM_EMAIL` e `GOOGLE_CLIENT_SECRET`.
- **Variables:** `HOSTED_DOMAIN_PREFIX`, `GOOGLE_CLIENT_ID`, `SEND_EMAIL_WITH_SES` (`true` só depois da saída do sandbox), `EXTENSION_IDS` e `FIREFOX_REDIRECT_URLS` (listas em JSON, como `["id"]`). Se as duas últimas faltarem, vale `[]` e o deploy remove esses redirects: defina-as antes de publicar as extensões.

### 3. Variáveis do repositório

O build da extensão, do painel e do site não usa o environment. Crie no nível do repositório `API_URL`, `COGNITO_USER_POOL_ID`, `COGNITO_HOSTED_DOMAIN`, `EXTENSION_COGNITO_CLIENT_ID`, `ADMIN_COGNITO_CLIENT_ID` e `WEB_COGNITO_CLIENT_ID` (output `web_client_id`), com os outputs do Terraform de produção. O `release.yml` falha se alguma estiver vazia, então o primeiro `apply` de produção é feito na sua máquina.

Opcionais, só para o site: as variáveis `CHROME_STORE_URL`, `EDGE_STORE_URL`, `FIREFOX_STORE_URL` e `PLAY_STORE_URL`, e o secret `SUPPORT_EMAIL`. O secret também fica no nível do repositório, porque o job de build não enxerga os do environment. Ele só mantém o endereço fora do código e dos logs: o site publicado mostra o e-mail a todos. Não use um endereço `@blockapps.<dominio>`: esse nome é um CNAME para o CloudFront e não aceita registro MX, então não recebe e-mail.

O `Terraform Plan` das PRs é do `dev`, também lista só recursos e ações, e se pula sozinho sem o secret `AWS_ROLE_ARN` no nível do repositório. Não crie esse secret no repositório com a role de produção: ela só aceita o environment.

### Conferir o plan antes do release

O `release.yml` planeja e aplica em seguida, sem pausa para revisar. Para ver antes o que mudaria, rode o workflow **Production Plan** (Actions > Production Plan > Run workflow, na `main`) e aprove o environment `production`. Ele só executa `terraform plan` e escreve no resumo da execução as ações, os nomes dos recursos e, nas atualizações, os atributos que mudam, sem valores. A linha `WARNING` avisa quando algum recurso seria apagado ou recriado. O release planeja de novo ao rodar: se algo mudar na conta nesse intervalo, o resultado pode ser outro.

### Ordem segura ao publicar a restrição por client das rotas /admin

1. Rode o `terraform apply` primeiro. Ele cria a variável `ADMIN_CLIENT_ID` da função `admin` e o segundo authorizer JWT (`cognito-jwt-admin`, com audiência só do client do painel) nas rotas `/admin/{proxy+}`.
2. Só depois faça o release do backend. O `adminHandler` falha ao iniciar sem `ADMIN_CLIENT_ID`, então código novo com infraestrutura antiga derruba as rotas `/admin`.
3. Confira que a variável do GitHub `ADMIN_COGNITO_CLIENT_ID` é igual ao output `admin_web_client_id` do Terraform. Se divergir, o painel é construído com um client que o authorizer e o backend recusam.

## Host do resolvedor DNS (`dns_host`)

A Lambda `api` gera o perfil iOS `GET /dns/profile.mobileconfig` apontando para `https://<dns_host>/dns-query/<token>`. O host vem da variável Terraform `dns_host` (módulo `api` e ambiente `dev`), que vira a variável de ambiente `DNS_HOST` da Lambda. O ambiente de produção ainda não a define; localmente, use `dns_host` no `terraform.tfvars`.

- O valor precisa ser só o hostname em minúsculas (`dns.exemplo.com`), sem `https://`, porta, caminho ou espaço. O Terraform recusa outro formato no `plan` e a Lambda falha ao atender a primeira chamada com o log `invalid dns host configuration`.
- Ele precisa casar com o domínio público do resolvedor DoH: é esse nome que o iPhone vai consultar, com o certificado TLS correspondente. A Lambda `dns` recebe o mesmo `DNS_HOST` (via `var.dns_host`), para os dois lados ficarem alinhados.
- Vazio (padrão) desliga o recurso: a rota responde `404 dns blocking is not configured` e nenhum perfil é gerado.
- **O Terraform não cria o domínio nem o certificado.** O hostname `dns_host` precisa de um domínio personalizado do API Gateway (ou outra frente) com certificado ACM e registro DNS apontando para a API, criados à parte. Sem isso o perfil aponta para um nome que não resolve.

## Rotas autenticadas e CORS

As rotas `/{proxy+}` e `/admin/{proxy+}` listam os métodos um a um (`authenticated_methods`). Não use `ANY`: ele também captura o `OPTIONS` que o navegador manda antes de cada chamada, o authorizer JWT responde `401` e o site, o painel e a extensão ficam sem API. Sem rota para `OPTIONS`, o API Gateway responde sozinho com a configuração de CORS.

## Resolvedor DoH (Lambda `dns`)

O módulo `api` publica a função `<prefixo>-dns` (handler `index.dnsHandler`, mesmo pacote `lambda.zip`) e as rotas abertas `GET /dns-query/{token}` e `POST /dns-query/{token}`.

- **Rotas abertas, e só elas.** As duas rotas usam `authorization_type = NONE`: o iPhone não manda JWT, e o segredo é o token do caminho. Elas são mais específicas que as rotas gulosas `/{proxy+}` (JWT), que continua valendo para todo o resto. A permissão de invocação da Lambda restringe o `source_arn` a `.../*/*/dns-query/*`.
- **IAM mínimo e só de leitura.** A role da `dns` é própria (não reaproveita a da `api`) e só tem `dynamodb:GetItem` e `dynamodb:Query` na tabela (sem o índice `due-changes`, sem escrita).
- **Ambiente.** `TABLE_NAME`, `DNS_UPSTREAM_URL` (URL `https`, validada no Terraform e na Lambda; padrão `https://1.1.1.1/dns-query`) e `DNS_HOST`. Timeout de 3 segundos (`dns_timeout_seconds`); o upstream tem teto de 2 segundos.
- **Concorrência.** `dns_reserved_concurrent_executions` (padrão `-1`, sem reserva) isola a rota aberta do resto da conta. Contas novas com limite baixo de concorrência não conseguem reservar; depois de aumentar a cota, reserve um valor (por exemplo 50) para um pico de consultas não consumir a concorrência da API.
- **Throttling próprio.** As rotas têm `route_settings` com `dns_throttling_rate_limit` (500 por segundo) e `dns_throttling_burst_limit` (1000), bem acima do padrão da API (50 e 100), porque uma tela abre dezenas de consultas de uma vez e o limite é por rota, somando todos os usuários. Acima disso o API Gateway responde `429` e o aparelho fica sem resolver DNS: ajuste ao volume real.
- **Alarmes.** `dns-query-4xx` (4xx somando GET e POST nas rotas, que inclui o `429` de throttling: o HTTP API não tem métrica separada; as rotas têm `detailed_metrics_enabled`; limite `dns_client_error_alarm_threshold`), `dns-lambda-throttles` (Lambda `dns` limitada pela concorrência) e um alarme por métrica do resolvedor no namespace `BlockApps/Dns` (métricas EMF gravadas no log da Lambda): `DnsFailOpen` (qualquer ocorrência alarma), `DnsTokenLookupFailure` e `DnsUpstreamFailure`. Todos publicam no tópico `<prefixo>-alarms`.
- **O log de acesso não grava o caminho.** O formato do log de acesso usa `$context.routeKey` (que mostra `/dns-query/{token}`) e não inclui `$context.path` nem `requestOverride`, porque o token está no caminho. Não adicione esses campos.
- **Ordem de publicação.** Primeiro `terraform apply` (cria a função, as rotas e os alarmes, e exige `lambda.zip` com o `dnsHandler`, então empacote antes), depois o `release.yml`. Defina antes o `dns_host` do ambiente, o domínio e o certificado do hostname.

## O que a infraestrutura garante (e o que não)

- **Handlers especializados.** A função `api` só acessa o DynamoDB. A função `account` exclui a própria conta e, no Cognito, só pode ler e apagar usuários. A função `admin` acessa o Cognito e exige **MFA TOTP ativo** (`ADMIN_REQUIRE_MFA`, desligável apenas por emergência). A função `scheduler` aplica as mudanças de regras vencidas a cada 5 minutos disparada pelo EventBridge Scheduler.
- **Hospedagem estática segura.** Painel e site de usuários servidos via CloudFront com Origin Access Control (OAC) sobre bucket S3 privado e cabeçalhos estritos de CSP, X-Frame-Options e nosniff.
- **Observabilidade.** Alarmes CloudWatch para erros 5XX no API Gateway, throttling e p95 de duração na Lambda da API e erros na Lambda `scheduler`, além de alerta de teto de custos no AWS Budgets. Todos os alarmes publicam no tópico SNS `<prefixo>-alarms`; informe `alarm_email` para receber o aviso por e-mail (a AWS envia um link de confirmação na primeira vez).
- Tabela com criptografia, backup contínuo (PITR) e `prevent_destroy`. O user pool também tem `prevent_destroy`; ligue `protect_from_deletion` em produção.
- Cognito: senha mínima de 10 caracteres, MFA configurável com TOTP obrigatório para administradores, revogação de tokens e tokens de acesso de 15 minutos.
- `allow_self_signup` ligado por padrão para cadastro aberto de usuários.
- Suporte a envio de e-mails em produção com SES (`ses_identity_arn` e `ses_from_address`).
- API com throttling (50 por segundo, rotas de saúde e `POST /dns/rotate` mais restritas: 2 por segundo, rajada de 5, e as rotas do resolvedor DoH com limite próprio e alto), logs de acesso e CORS restrito às origens do painel e do site.
- Estado em bucket privado, versionado, criptografado, só por TLS, com versões antigas expirando em 90 dias.
- Nunca coloque chaves de acesso no repositório. Para CI, use OIDC.

## Desmontar um ambiente

Com `prevent_destroy` o `terraform destroy` falha de propósito. Para apagar um ambiente de teste, remova temporariamente o bloco `lifecycle { prevent_destroy = true }` dos recursos, desligue `protect_from_deletion`, aplique e então rode o `destroy`. Isso apaga os dados.
