# Desenvolvimento Local

Instruções para executar o ambiente localmente sem dependência direta da nuvem AWS.

## Pré-requisitos

- Node.js 24+
- pnpm 12+
- Docker e Docker Compose (para DynamoDB local)

## 1. Banco de Dados Local (DynamoDB Local)

Para rodar os testes de integração do backend contra o DynamoDB local:

```powershell
docker compose -f docker-compose.backend.yml up -d
$env:DYNAMODB_ENDPOINT = "http://127.0.0.1:8000"
pnpm test
```

### Visualizar os dados (equivalente ao pgAdmin)

Os dois arquivos de compose sobem o `dynamodb-admin`, uma interface web para ver e editar tabelas e itens do DynamoDB local. Abra `http://127.0.0.1:8001`.

Em produção não há painel hospedado. Use o Console AWS (DynamoDB → Explore items) ou o NoSQL Workbench com suas credenciais. Para não usar credencial de administrador, assuma com MFA a role somente leitura do output `data_reader_role_arn` do Terraform.

## 2. Servidor de API Local

Para servir a API Hono localmente sem deploy na AWS:

```powershell
docker compose -f docker-compose.local.yml up -d --build
```

O servidor sobe em `http://127.0.0.1:3000`.

### Autenticação em Desenvolvimento

O servidor local aceita tokens no formato `Authorization: Bearer dev:<userId>:<grupos>`:
- Administrador: `Bearer dev:00000000-0000-4000-8000-0000000000a1:admin`
- Usuário comum: `Bearer dev:00000000-0000-4000-8000-0000000000b1:user`

### Resolvedor DoH local

O mesmo servidor atende `GET` e `POST /dns-query/<token>` sem JWT, com o mesmo resolvedor da Lambda `dns` (ver "Resolvedor DNS sobre HTTPS" em `docs/BACKEND.md`). O token é o que `POST /dns/profile` devolve para o usuário de desenvolvimento.

- `DNS_UPSTREAM_URL` define para onde as consultas liberadas são encaminhadas. Precisa ser `https`; sem ela, usa `https://1.1.1.1/dns-query`, então a máquina precisa de internet para consultas não bloqueadas. Defina antes de subir (`$env:DNS_UPSTREAM_URL = 'https://dns.google/dns-query'`); o `docker-compose.local.yml` repassa a variável ao container.
- Consulta de teste, com o token obtido em `POST /dns/profile` (`<token>` tem 43 caracteres): `curl -s "http://127.0.0.1:3000/dns-query/<token>?dns=AAABAAABAAAAAAAAB2V4YW1wbGUDY29tAAABAAE" --output resposta.bin` (a consulta `A example.com` em base64url). Um token malformado ou desconhecido responde `404` vazio.
- O cache do resolvedor vale por processo: depois de criar uma regra, a mudança aparece em até 30 s.

## 3. Painel Administrativo (`apps/admin`)

```powershell
pnpm --filter @block-apps/admin dev
```

Abre em `http://localhost:5173`. As variáveis de conexão ficam em `apps/admin/.env`.

Para rodar o painel em container Docker com Nginx:

```powershell
docker compose --env-file apps/admin/.env up admin -d --build
```

O `.env.example` traz só valores de exemplo: copie para `.env` e troque pelos valores do seu ambiente (outputs do Terraform) antes de usar. O build da imagem falha se alguma variável `VITE_*` estiver vazia.

Abre em `http://localhost:8080`.

### Site para usuários (`apps/web`)

```powershell
pnpm --filter @block-apps/web dev
```

Abre em `http://localhost:5174`. As páginas públicas funcionam sem `.env`; o login precisa das variáveis de `apps/web/.env.example`.

## 4. Extensão Chrome (`apps/extension`)

```powershell
pnpm --filter @block-apps/extension build
```

Carregue a pasta `apps/extension/dist` em `chrome://extensions` ativando o modo de desenvolvedor.

## 5. Aplicativo Android (`apps/mobile`)

```powershell
pnpm --filter @block-apps/mobile start
```
