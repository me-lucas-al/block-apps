# O que falta para lançar

Situação em 29/12/2026. Este arquivo resume só o que está pendente. O plano completo, com decisões e itens prontos, está em [LAUNCH.md](LAUNCH.md).

O repositório é público: use `<dominio>` aqui, e nunca coloque domínio real, e-mail, token ou ID de conta.

## Resumo

| Frente | Situação |
| --- | --- |
| Backend, site e painel | Publicados em produção |
| Visual novo do painel e da extensão ([#126](https://github.com/me-lucas-al/block-apps/pull/126)) e ícones ([#127](https://github.com/me-lucas-al/block-apps/pull/127)) | Na `main` |
| Visual novo no site | Pronto, falta publicar |
| Visual novo no app Android | Código pronto; falta ver em aparelho |
| Chamadas autenticadas em produção | O navegador não consegue fazê-las até o deploy da [#132](https://github.com/me-lucas-al/block-apps/pull/132) |
| Lojas | Textos prontos em [STORES.md](STORES.md); faltam contas, imagens e testes |

Nada foi testado em celular real, com a extensão instalada, nem com o login real do começo ao fim.

## 1. Decisões do dono

- [x] Aprovar o visual e o símbolo (PRs #126 e #127).
- [x] "Permitir em horários" abre com um horário em branco.
- [ ] Revisar a política de privacidade e os termos (`/privacidade` e `/termos` no site). O responsável pelos dados já aparece na política.
- [x] Público-alvo (18 anos ou mais), licença no Firefox (todos os direitos reservados) e permissões do Android que saem.
- [ ] Decidir os outros itens **[DONO]** do [STORES.md](STORES.md): categorias e registro de IP.

## 2. Produção na AWS

- [x] Aplicar `infra/environments/production` e `infra/github_access`.
- [x] Criar o environment `production` no GitHub com revisor e restrição de branch, e cadastrar os secrets do deploy.
- [x] Publicar o painel e o site pelo `release.yml`.
- [ ] Aprovar o deploy da #132 e confirmar, no site, que uma regra pode ser criada.
- [ ] Conferir se o domínio de e-mail aparece como verificado no SES, pedir a saída do sandbox e, depois da aprovação, mudar `SEND_EMAIL_WITH_SES` para `true`, o que também liga os e-mails do Block Apps: publique o site antes, num release anterior. Até lá o Cognito envia cerca de 50 e-mails por dia.
- [ ] Cadastrar `GOOGLE_CLIENT_ID` e `GOOGLE_CLIENT_SECRET` no environment `production`. Sem eles o login com Google não funciona.

## 3. Contas e materiais

- [ ] **Google Play Console** e pelo menos 12 testadores. É o prazo mais longo: o teste fechado exige 14 dias seguidos.
- [ ] **Microsoft Edge Add-ons**: pedir ao suporte a revisão do cadastro bloqueado.
- [ ] **Google Cloud**: criar o cliente OAuth com o retorno `https://<hosted_login_domain>/oauth2/idpresponse` e publicar a tela de consentimento.
- [ ] **E-mail de suporte**: o domínio já tem registros MX. Falta confirmar que uma mensagem para `suporte@<dominio>` chega.
- [ ] **Expo/EAS**: gerar o primeiro APK e cadastrar `EXPO_TOKEN` e `EAS_PROJECT_ID` no environment `production` (seção 5 do [LAUNCH.md](LAUNCH.md)).
- [ ] Capturas de tela, vídeo do uso da acessibilidade e conta de teste para os revisores das lojas.

## 4. Código

- [x] Fazer o merge das PRs #126 e #127.
- [x] Aplicar o visual novo em `apps/web`.
- [x] Aplicar o visual novo em `apps/mobile`, com tema escuro, botões maiores, campos com rótulo e a exclusão de conta na tela "Conta".
- [x] **Painel:** a tela de cadastro da verificação em duas etapas abre quando a API a exige. Falta conferir com o login real.
- [x] Atualizar as instruções de `/excluir-conta` no site. O passo do Android já descreve o menu "Conta" do visual novo do app: publique os dois juntos.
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

1. Aprovar o deploy da #132 e testar o login no site e no painel.
2. Conta do Google Play e testadores, por causa dos 14 dias de teste fechado.
3. Google Cloud e EAS, para testar no celular.
4. Saída do sandbox do SES.
5. Lojas.
