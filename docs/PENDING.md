# O que falta para lançar

Situação em 29/12/2026. Este arquivo resume só o que está pendente. O plano completo, com decisões e itens prontos, está em [LAUNCH.md](LAUNCH.md).

O repositório é público: use `<dominio>` aqui, e nunca coloque domínio real, e-mail, token ou ID de conta.

## Resumo

| Frente | Situação |
| --- | --- |
| Backend, site, hospedagem e fluxo de publicação | Código pronto na `main` |
| Visual novo do painel e da extensão ([#126](https://github.com/me-lucas-al/block-apps/pull/126)) e ícones ([#127](https://github.com/me-lucas-al/block-apps/pull/127)) | Na `main` |
| Visual novo no app Android | Código pronto; falta ver em aparelho |
| Visual novo no site | Falta fazer |
| Produção na AWS | Nada foi aplicado ainda |
| Lojas | Textos prontos em [STORES.md](STORES.md); faltam contas, imagens e testes |

Nada foi testado em celular real, com a extensão instalada, nem com o login real de produção.

## 1. Decisões do dono

- [x] Aprovar o visual e o símbolo (PRs #126 e #127).
- [x] "Permitir em horários" abre com um horário em branco.
- [ ] Revisar a política de privacidade e os termos (`/privacidade` e `/termos` no site). O responsável pelos dados já aparece na política.
- [x] Público-alvo (18 anos ou mais), licença no Firefox (todos os direitos reservados) e permissões do Android que saem.
- [ ] Decidir os outros itens **[DONO]** do [STORES.md](STORES.md): categorias e registro de IP.

## 2. Publicar na AWS

Do dono, nesta ordem:

- [ ] Criar um token na Cloudflare (modelo "Edit zone DNS", só na zona do domínio) e guardá-lo no Windows:

  ```powershell
  [Environment]::SetEnvironmentVariable('CLOUDFLARE_API_TOKEN', (Read-Host 'Token'), 'User')
  ```

- [ ] Preencher `infra/environments/production/terraform.tfvars` a partir de `terraform.tfvars.example`. O arquivo fica fora do Git.
- [ ] Abrir um terminal novo e entrar na AWS com `aws login`.

Depois, com o plano revisado e aprovado pelo dono antes de cada `apply`:

- [ ] Aplicar `infra/environments/production` na máquina local. Passo a passo em [INFRA.md](INFRA.md).
- [ ] Conferir se o domínio de e-mail aparece como verificado no SES e se um segundo `plan` sai sem mudanças.
- [ ] Pedir a saída do sandbox do SES e, depois da aprovação, ligar `send_email_with_ses`.
- [ ] Aplicar `infra/github_access`.
- [ ] Criar o environment `production` no GitHub, com revisor obrigatório e só a branch `main`, **antes** de cadastrar os secrets.
- [ ] Cadastrar os secrets e as variáveis listados em [INFRA.md](INFRA.md).
- [ ] Rodar o `release.yml` para publicar o painel e o site.

## 3. Contas e materiais

- [ ] **Google Play Console** e pelo menos 12 testadores. É o prazo mais longo: o teste fechado exige 14 dias seguidos.
- [ ] **Microsoft Edge Add-ons**: pedir ao suporte a revisão do cadastro bloqueado.
- [ ] **Google Cloud**: criar o cliente OAuth e publicar a tela de consentimento, depois que a AWS estiver no ar.
- [ ] **E-mail de suporte** no domínio raiz, `suporte@<dominio>`, com encaminhamento da Cloudflare. O domínio não tem registros MX em 29/12/2026. Endereços em `@blockapps.<dominio>` não recebem mensagens.
- [ ] **Expo/EAS**: projeto criado; falta gerar o primeiro APK (seção 5 do [LAUNCH.md](LAUNCH.md)).
- [ ] Capturas de tela, vídeo do uso da acessibilidade e conta de teste para os revisores das lojas.

## 4. Código

- [x] Fazer o merge das PRs #126 e #127.
- [ ] Aplicar o visual novo em `apps/web`.
- [x] Aplicar o visual novo em `apps/mobile`, com tema escuro, botões maiores, campos com rótulo e a exclusão de conta na tela "Conta".
- [x] **Painel:** a tela de cadastro da verificação em duas etapas abre quando a API a exige. Falta conferir com o login real.
- [ ] Atualizar as instruções de `/excluir-conta` no site, porque o visual novo muda o lugar do botão na extensão e no app (no app: "Conta" e depois "Excluir conta").
- [ ] Modo Instagram: fica para uma atualização depois do lançamento.

## 5. Testes reais

- [ ] **Android:** tela de consentimento, bloqueio de apps, sites adultos, palavras de busca e aba anônima, no Chrome e no Samsung Internet. Confirmar que a aba proibida sai da frente e que nenhum app comum é bloqueado por engano.
- [ ] **Visual do app Android em aparelho:** tema claro e escuro, teclado sobre os campos, seletor de hora, barras do sistema, fonte grande, TalkBack e a tela de bloqueio.
- [ ] **Extensão no Chrome, no Edge e no Firefox:** bloqueio de sites, conteúdo adulto e janelas anônimas, e login com Google.
- [ ] **Login** por senha e Google, cadastro e recuperação de senha no site, no app e na extensão. No painel, login por senha com verificação em duas etapas.
- [ ] **Sair da conta** no painel, no app e na extensão (issue [#34](https://github.com/me-lucas-al/block-apps/issues/34)).
- [ ] Uma regra criada no site chega ao Android e à extensão.
- [ ] Excluir a conta apaga os dados e libera os bloqueios em todos os aparelhos.
- [ ] Os alarmes chegam por e-mail.

## 6. Envio às lojas

- [ ] Confirmar o ID do Firefox (`block-apps@block-apps.dev`) antes do primeiro envio. Ele não muda depois.
- [ ] Enviar a extensão ao Chrome, ao Edge e ao Firefox.
- [ ] Cadastrar `EXTENSION_IDS` e `FIREFOX_REDIRECT_URLS` e publicar de novo.
- [ ] Preencher a declaração de acessibilidade no Play Console. É o maior risco de reprovação.
- [ ] Fazer o teste fechado e pedir o acesso à produção na Google Play.

## Por onde começar

1. Criar a conta do Google Play. Não depende da AWS.
2. Token da Cloudflare, `terraform.tfvars` e `aws login`, para liberar o `plan` real.
3. Com a AWS no ar: EAS, Google Cloud e testes reais.
4. Lojas.
