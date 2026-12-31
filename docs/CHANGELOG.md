# Changelog

> Doc **viva**: toda alteração entra aqui no dia em que acontece (§9 da constituição). Formato: data · escopo · o quê · por quê.

## 2026-09-05

- **docs(033)** — Criada a spec **033 — content handoff (8/20/26)** (tríade `requirements` + `design` + `tasks`) a partir do documento do Ethan `redflyingdragondevhandoff.md`. Índice de specs atualizado. Branch `feat/033-content-handoff`.
- **docs(processo)** — Criados `docs/methodology.md` (as 12 práticas e o ciclo de mudança), `docs/blockers.md` (pendências externas, B1–B6) e este `docs/CHANGELOG.md`, que a constituição exigia (§9) e não existia.
- **docs(adr)** — Aberto **ADR 0012** (proposto): Magic volta à LP e a página cresce para ~10 seções — reverte parcialmente o ADR 0009. **Aguardando aprovação do dono.**
- **docs(adr)** — Aberto **ADR 0013** (proposto): registra que o contato hoje roda em **FormSubmit**, não em Resend como diz o ADR 0010 — a doc estava mentindo sobre o código.
- **docs(033)** — Arquivada a cópia integral do handoff em `docs/specs/033-content-handoff-2026-08/source-handoff.md` como fonte da verdade da copy.

### Implementação da spec 033 (mesma data)

- **feat(033) — conteúdo**: `content/home.ts` reescrito com a copy verbatim do handoff (Tea Ceremony, Tai Chi, Yin & Yang, About, Services, Booking Policy, Magic, Connect, Tea List, calendários, eventos). `opportunities` virou `practices`, com `short` + `body`. Novo `content/captions.ts` (formato de legenda + as 6 legendas iniciais).
- **feat(033) — seções**: novas `Practice`, `YinYang`, `Services`, `About`, `Magic`, `Connect`, `TeaList`, `Availability`, `Events`; novos compartilhados `PricingTable`, `CalendarEmbed`, `Figure`, `TeaListForm`. `Opportunities.tsx` removido (virou `Practice`). `app/page.tsx` reordenado para a ordem do handoff.
- **feat(033) — tea list**: `lib/newsletter/{validateSignup,subscribe}.ts` com destino trocável por env e fallback para a caixa do dono; honeypot; falhas tipadas.
- **feat(033) — calendários e eventos**: `lib/calendar/{embedUrl,sources}.ts` e `lib/events/formatEventDate.ts`; as seções não renderizam enquanto os dados do Ethan não chegam (B1, B5).
- **docs(adr)**: **0012 aceito** pelo dono (Magic volta). Novo **0014**: travessão passa a ser proibido só na copy autoral — a copy do cliente entra verbatim. Constituição §0 atualizada.
- **fix(qualidade)** — consertados gates que **já estavam vermelhos antes desta spec**: 4 erros de lint em `webgl/cards/` (texture de detalhe saiu do `useMemo` para um cache de módulo; `prefer-const`) e 4 testes E2E presos em copy antiga do hero ("Wonder, in three forms.").
- **Verificação**: lint ✅ · typecheck ✅ · 147 testes unitários ✅ · build ✅ · 11 E2E ✅ · LCP 232 ms desktop / 132 ms mobile, CLS 0 (build de produção, §3).
- **Ferramentas**: navegadores do Playwright instalados em `D:\ms-playwright` (`PLAYWRIGHT_BROWSERS_PATH` no ambiente do usuário), seguindo a regra de manter instalações fora do C:.
- **docs(adr) — decisão do dono**: **ADR 0013 aceito** — o contato **fica no FormSubmit por tempo indeterminado** e isso **não é um problema**. O ADR 0010 (Resend) vira **superado**, não pendência; constituição §2 e §10 atualizadas (FormSubmit + honeypot, sem Turnstile). Blocker B7 encerrado.
- **feat(033) — presença visual** (pedido do dono ao ver no ar): **Yin & Yang** ganha o par de fotos (chá + tai chi) e os dados do pacote puxados da tabela (`PricingRow.id`); **Connect** vira três cartões com ícones de line-art dourado e lift no hover/foco; **Tea List** vira painel com selo 茶 e brasa dourada atrás. Só `transform`/`opacity` animam (§5); sem overflow horizontal a 390px.
- **feat(033) — rodada visual 2** (pedido do dono, "quero extraordinário"):
  - **Magic** ganha um leque de cartas em line-art dourado (não há foto de mágica no projeto — blocker B9) e layout em duas colunas.
  - **Connect** vira três cartões com preview real (mini-feed do Instagram, retrato no e-mail, foto do podcast), inclinação 3D no cursor (`TiltCard`, só mouse, desligada no toque e no reduced-motion) e caminho pronto para o embed do YouTube.
  - **Tea List** vira faixa full-bleed: foto da cerimônia ao fundo, vapor subindo em SVG (`@keyframes steam-rise`, transform/opacity), painel de vidro e selo 茶.
  - **Booking policy** vira `<details>` minimalista ("+" que expande), reusado também na seção **Magic**.
- **Achado**: o canal **The Third Steep não tem nenhum vídeo publicado** (feed vazio, canal de 22/07/2026) — por isso o embed do YouTube dá erro 153. O código está pronto: basta preencher `connect.links[].embed` quando ele publicar (blocker B8).
- **Responsividade verificada** a 320, 360, 390, 414, 768 e 1440 px: **0 px de overflow horizontal** em todas.
- **feat(033) — embeds reais no Connect** (ADR 0015): post do Instagram embutido de verdade (com o cabeçalho branco do IG recortado), player do YouTube embutido **rotulado como placeholder** (canal Tea House Ghost, já que The Third Steep não publicou nada), e o card de e-mail virou painel desenhado (envelope + selo) para casar com o resto da página.
- **Correção de um diagnóstico meu**: o erro 153 do player vinha do navegador de preview, não do canal vazio. O que comprova o canal vazio é o feed RSS sem entradas. No localhost os dois embeds carregam.
- **feat(033) — Connect vira bento grid**: os três tiles tinham alturas desalinhadas (lia como quebrado). Agora o Instagram é o tile alto (2 linhas, é o feed que se move) e podcast + e-mail são tiles largos ao lado; cada mídia preenche a célula (`auto-rows-fr` + `flex-1`) em vez de ditar a altura, e o cabeçalho/rodapé branco do Instagram é recortado em cima e embaixo (`cropTop`/`cropBottom`). Verificado a 390, 820 e 1440 px, 0 px de overflow.
- **fix(033) — Tea List refeita**: a versão anterior estava desalinhada (texto centralizado, campos à esquerda, botão centralizado) e empilhava efeitos sobre um formulário de dois campos. Agora são duas colunas: foto legível de um lado, e do outro o selo, o eyebrow, o título, a copy, os campos e o botão **todos na mesma margem esquerda** (verificado: 5 blocos com o mesmo `left`, no desktop e no celular). Fora: o vapor SVG (esticava e virava borrão) e o painel de vidro; os campos ganharam borda visível.
- **fix(033) — booking policy ganha "Read more"**: o "+" sozinho não dizia que abria. Agora o controle é `Read more` / `Read less` em dourado, com o "+" girando ao lado, nas duas tabelas (Services e Magic).
- **fix(033) — cartas cortadas no celular**: no mobile o palco 3D começava em `top-[24vh]`, então a carta que saía era **decepada por uma linha no meio da tela** e sobrava um bloco preto onde o título já tinha sumido (ele desaparece de propósito conforme o baralho trava). Agora, abaixo de 640 px, o palco preenche a tela travada (`inset-0`) e a carta sai pela borda de cima. Desktop intacto (`sm:top-[22vh]`).

## 2026-09-07

- **deploy(vps)** — produção migrada da Vercel (conta pausada) para a **VPS Hostinger** `72.61.59.26`, onde o site já estava servido desde julho. Atualizado `/var/www/magic-thai-tea` para a branch `feat/033-content-handoff`, `npm ci` + build (2 min) e `pm2 restart tai-tea`. **https://theredflyingdragon.com no ar com o conteúdo novo** (200, ~0,68 s).
- **Nenhum dos 9 containers vizinhos foi tocado** (banco-horas, crm, n8n, caddy, frases-api, estudo-c1, matrizes-logicas, deploy-web, deploy-redirector) — uptimes intactos, conferidos depois do deploy.
- **Segurança do deploy**: commit anterior salvo em `/root/tai-tea-rollback-commit.txt` e build anterior em `.next.bak`; o build roda **antes** do restart, então uma falha não derruba o site.
- **docs**: novo **ADR 0016** (hospedagem na VPS), runbook `docs/deploy-vps.md` (deploy, rollback, mapa de portas) e `docs/handoff/mensagem-ethan-dns.md` (mensagem pronta pro Ethan, no tom do dono).
- **Achado**: `http://theredflyingdragon.com` **sem HTTPS cai no app `banco-horas`** — a porta 80 da VPS é dele. HTTPS está correto. Correção proposta e **não executada** (mexe em app de terceiro): blocker B11.
- **Achado**: o DNS da Namecheap **já aponta** para a VPS (A de `@` e `www` → 72.61.59.26), com certificado Let's Encrypt válido. A mensagem pro Ethan virou conferência, não setup.

## 2026-09-20

- **Handoff v2 do Ethan** (doc de 3/9) capturado, com as 17 URLs da Stripe extraídas do DOM (10 "Buy" públicas, 7 "Book" privadas) e arquivado em `docs/specs/034-handoff-v2-loja-e-precos/source-handoff-v2.md`.
- **ADR 0017** — a loja entra e os serviços seguem pessoais; reverte o ADR 0012 no ponto "conversão única" e atualiza a constituição §0.
- **Spec 034** aberta (tríade) com R1–R20 e os bloqueios B13–B17.
- **feat(shop)** — seção "Shop the Tea" entre Testimonials e Connect: prateleiras por faixa com o preço na régua, gavetas de papel creme com carimbo 買 e "Buy on Stripe" visível, 5 pranchas de foto placeholder (Unsplash, baixadas), balcão fixo com a regra de frete antes do primeiro clique e o bloco de combos com a aritmética real ($26,85 em três avulsos). Nova animação-assinatura `ShelfRule`.
- **Desenho escolhido por painel**: 3 direções independentes (editorial, apotecário, galeria) julgadas por 3 critérios (marca, conversão, execução). A primeira versão (grid de cards com `hover:scale`) foi descartada por ser exatamente o vício que o dono apontou.
- **Testes** — `content/shop.test.ts` (9) e `e2e/shop.spec.ts` (4), incluindo o **guard que falha se `book.stripe.com` aparecer** em qualquer lugar do site. Total: 156 unitários + 15 E2E.
- **Achados registrados**: cada link da Stripe é um pedido separado (3 chás = 3 fretes); prazo de envio é exigência legal antes da compra; 10 botões "Buy" idênticos quebram leitor de tela; `NEXT_PUBLIC_*` é inlinado no build, então ligar calendário exige rebuild.
- **feat(034) — resto do handoff v2 aplicado**: tabela de serviços virou 5 faixas (nome + preço, sem colunas), "Extended Workshop" apagado de copy/testes/docs, Magic vira $400–$1,200 e $150–$300 (sem /hr e /session), política passa a **pagamento integral na confirmação** e aparece **aberta** perto dos preços **e** de novo perto do contato, About e Magic com a copy encurtada da v2.
- **B15 resolvido sem perguntar ao Ethan**: abri a página da Stripe do Tasting Flight — **US$ 38,00** fixo (frete 8,95, total 46,95). O "$30–$45" do doc era rascunho.
- **B1 e B16 resolvidos do mesmo jeito**: abri as duas agendas. `ce9beb1c…` é "TAI CHI ARMBRIDGE FAMILY CLASSES" (aulas recorrentes) e `8c1caa62…` é "RED FLYING DRAGON BUSINESS" (blocos "ocupado"). Os dois calendários estão **ligados**, com os ids como padrão no código (são públicos) e env como override.
- **PricingTable** passa a renderizar só a coluna que existe; `YinYang` cita só a faixa, já que grupo e duração saíram da tabela.
- **Verificação**: lint ✅ typecheck ✅ **160 unitários** ✅ build ✅ **15 E2E** ✅ · overflow 0 px em 320/390/1440 · **LCP 248 ms desktop / 220 ms mobile, CLS 0** medidos no build de produção **com** loja e os dois calendários ligados.
- **fix(034) — política de reserva sobe para antes do formulário**: estava depois do botão de enviar, onde ninguém lê, e a cobrança agora é integral na confirmação.
- **fix(034) — nome de cliente exposto**: o calendário público de Tai Chi lista reservas privadas por nome ("Private training with Wayne"). O `CalendarEmbed` ganhou `linkOnly`: o site mostra título, texto e botão, mas **não republica a grade** até o Ethan mover esses eventos (blocker B18). O calendário de disponibilidade continua embutido, porque só mostra "ocupado".
- **feat(034) — a grade de aulas passa a ser nossa, não um iframe do Google**: o embed republicava a agenda inteira do Ethan, e o Google não tem parâmetro para esconder título de evento. Agora lemos o feed `.ics` público e desenhamos a lista no layout do site (`lib/calendar/parseSchedule.ts` + `ClassSchedule.tsx`), revalidando de hora em hora.
- **O parser trabalha por allowlist**: só publica o que parece uma aula dele (Tai Chi, Song Gong, Qigong, Cultivation, Meditation) e nunca o que parece privado. Aquela agenda contém, de verdade, **reservas por nome de cliente** ("Private training with Wayne"), **recados pessoais** ("Handyman comes to fix the locks") e **o endereço residencial dele** no campo de local — nada disso chega ao site. Local vira "Online", "In person" ou o nome do espaço público; endereço de rua nunca é publicado.
- 14 testes novos sobre um recorte real da agenda, incluindo um que falha se "Wayne", o endereço ou o link do Zoom aparecerem na saída.
- **feat(034) — "See When I'm Free" também deixa de ser iframe**: o embed usava só a agenda "BUSINESS", mas as reservas privadas do Ethan vivem na agenda de **aulas** — então quinta 11h aparecia livre enquanto ele dava aula. Agora o site lê **as duas agendas**, marca ocupado sem dizer com quem, e não conta aula aberta como ocupado (dá pra entrar nela). 14 dias à frente, revalidado de hora em hora.
- `lib/calendar/parseBusy.ts`: expande recorrência semanal, respeita cancelamento (EXDATE), junta blocos sobrepostos e devolve **só dia, início e fim** — o tipo de saída não tem onde guardar nome, local ou convidado. 9 testes, incluindo um que falha se "Wayne", o endereço ou o Zoom aparecerem.
- O botão "View availability" virou "Talk to Ethan": o calendário agora está na própria página, então o próximo passo é a conversa.


## 2026-09-21

- **Auditoria pré-entrega** (5 agentes: copy, privacidade, visual, links, veredito). Reprovou o site com dois bloqueios e quatro importantes. Corrigido:
  - **"View the schedule" levava à agenda crua do Google** — com nome de cliente, endereço residencial e link do Zoom a um clique. Agora o botão é "Talk to Ethan" → `#contact`. A lista continua saneada.
  - **Player do podcast achatado (449×141) e dentro de um link** — clicar no play navegava pra fora. O card deixou de ser `<a>`: só a legenda é link, e cada mídia tem a proporção dela (vídeo 16:9, post do Instagram 4:5). O rodapé branco do Instagram sumiu.
  - **Connect encolhia pra largura do conteúdo** (`mx-auto` dentro de `flex-col`); ganhou `w-full`.
  - **Cartas no celular sob o título** (fallback estático, reduced-motion): o `DeckPoster` vira carrossel horizontal no celular — uma carta por tela, como no 3D. Medido: a carta começa 170 px abaixo do título em 390 e 46 px em 320.
  - **Loja**: legenda "Placeholder photography" (8,8 px, contraste 2,6:1) removida — as pranchas não mostram produto, então não precisam de aviso; o marcador fica no código. Ginger Elixir passa de "/ serving" para "/ pack".
  - **"Shop" no menu**, entre "The practice" e "Talk to Ethan".
- **Preços conferidos na Stripe, os 10**: cada página cobra exatamente o preço do site + $8,95 de frete.- **ops — porta 80**: `http://theredflyingdragon.com` abria o **Banco de Horas, com a API dele sem senha** (auditoria confirmou 5 KB de JSON em `/api/state`). O Caddy assumiu a porta 80: nosso domínio responde **301 → https**; qualquer outro acesso http, inclusive `http://72.61.59.26`, vai pro banco-horas como antes, agora na 8081. Backup dos três arquivos antes, rollback automático preparado, os 5 sites HTTPS conferidos antes e depois, dados do banco-horas intactos.
- **ops — fuso**: build e processo com `TZ=America/Los_Angeles`. A disponibilidade começava em "amanhã" à noite porque o servidor roda em UTC; conferido ao vivo que agora começa em "hoje" em LA.
- **Verificação final ao vivo** (desktop e celular): nenhum nome de cliente, endereço ou Zoom; nenhum link para a agenda crua; 0 links de reserva privada; 10 de compra; nenhum player dentro de link; "Shop" no menu; 0 px de overflow.

## 2026-09-23

- **feat(shop) — notas de degustação do Ethan** (commit 5511ce4, de 22/09, que faltava registrar aqui): as 7 gavetas trocam o genérico "15g pack" pelas notas que ele mesmo escreveu nas páginas da Stripe ("Floral, umami.", "Vintage style, roasted.", "Rare varietal. Honey, citrus."…). É copy dele que só existia no checkout.

### Auditoria de QA final (site ao vivo + repositório)

Conferido ao vivo com Playwright em 1440px e em iPhone 13, nos dois caminhos de animação (WebGL e `reducedMotion`).

- **fix(a11y) — a seção das cartas era invisível para leitor de tela.** No caminho 3D (a maioria dos visitantes) o `Stage3D` só renderizava o poster acessível quando o 3D estava **desligado**, e embrulhava a cena em `aria-hidden`. Resultado medido: o texto acessível de `#worlds` era só "Three forms", e o Tab pulava a seção inteira. Agora o poster fica sempre no DOM — `sr-only` quando o 3D está ligado, com `focus-within:not-sr-only` para nunca virar parada de Tab invisível. Medido depois: 3 `<details>`, os três títulos e os três "Book" acessíveis, e o desenho não mudou um pixel.
- **fix(contact) — o campo de telefone trocava o país em silêncio.** Quem limpasse o campo por reflexo e digitasse "(415) 699-1715" como o placeholder mostra acabava com "+41 56 991 71 5" — **Suíça**. São 10 dígitos, então passava em `validateContactForm` e o lead chegava errado na caixa do Ethan, sem aviso. `countryCallingCodeEditable={false}` prende o "+1"; o país só muda pela bandeirinha. Medido depois: limpar e redigitar devolve "+1 415 699 1715".
- **fix(privacidade) — o player do podcast virou `youtube-nocookie.com`.** O host normal puxa a stack de anúncios do Google (`googleads.g.doubleclick.net`, `ad_status.js`) no carregamento, e a página não tem banner de consentimento nenhum. Mesmo caminho, mesmos parâmetros, mesmo player.
- **fix(privacidade) — a bandeira do telefone deixa de vir de um terceiro.** O `react-phone-number-input` buscava `purecatamphetamine.github.io/country-flag-icons` (um GitHub Pages pessoal) em todo visitante que chegava ao formulário. Agora usa os SVGs do próprio pacote (`flags={flags}`). Medido depois: **zero** requisições a terceiros fora dos embeds do Instagram e do YouTube.
- **fix(a11y) — os 7 links de compra de chá não diziam o preço.** O preço mora na régua da prateleira, visualmente ao lado mas fora do link, então o leitor de tela ouvia "Bao Zhong 15g pack Buy on Stripe" e clicava sem saber se era o de $10 ou o de $15. Agora usam o mesmo `buyLabelFor()` que as três caixas já usavam: "Buy on Stripe: Bao Zhong, $10".
- **fix(handoff) — a coluna de preço volta a se chamar "Price range" nas duas tabelas.** A do Magic dizia "PRICE" no desktop, e abaixo de 768px (onde o `<thead>` some) **as duas** empilhavam com o rótulo "Price". Uma constante única, `PRICE_LABEL`, agora alimenta o cabeçalho e o `data-label` do empilhamento, que não podem mais divergir.
- **fix(loja) — o Six-Tea Sampler recupera a ressalva do handoff.** O doc diz "One 15g pack of all six teas **(not Ginger Elixir)**" e o site tinha cortado o parêntese. Com o Elixir à venda logo acima e a caixa de $79 ao lado descrita como "all six teas plus the Ginger Elixir", um comprador de $74 tinha motivo de sobra para esperar o elixir no pacote. Agora: "One 15g pack of all six teas. The Ginger Elixir is not included."
- **fix(loja) — o combo volta a se chamar "Tasting Flight — Pick Any 3"**, o nome do Ethan no handoff. "Pick Any 3" é a parte que diz que a escolha é do comprador.
- **fix(a11y) — alvo de toque e foco da gaveta "Shipping & orders"**: 16px de altura viraram 32 (`-my-2 py-2`, sem mover nada opticamente), e o foco deixou de ser só um sublinhado.
- **fix(a11y) — o separador "·" da grade de aulas ganhou `aria-hidden`**: é pontuação entre dois dados que um espaço já separa, media 2,04:1 e era lido em voz alta.
- **Blindagem contra o buraco que escondeu a legenda do Golden Rooster**: `content/captions.test.ts` passa a cruzar as chaves de `CAPTIONS` com todos os `src` que a página de fato renderiza. Uma legenda nova que não caia em nenhuma foto agora **quebra o build**, em vez de sumir. A única órfã conhecida está listada e explicada (blocker B20).
- **Não mexido de propósito**: a foto `/images/worlds/taichi.jpg` é um placeholder de banco de imagens (uma mão segurando um celular). Pendurar nela a legenda "Golden Rooster Stands on One Leg" seria legendar uma mentira — fica esperando a foto do Ethan (B20).
- **Verificação**: lint ✅ typecheck ✅ **188 unitários** ✅ build ✅ **15 E2E** ✅ · contraste: **0 reprovações** em texto informativo (o "·" decorativo saiu por ser `aria-hidden`) · hierarquia de headings sem pular nível nos **dois** caminhos de animação · 0 px de overflow horizontal em 390px · anel de foco medido em `rgb(224,160,64) solid 2px`, offset 2px.
- **Continua pendente de deploy**: nada disso, nem o commit 5511ce4, está no ar. Produção serve o build de 362c401. Ver `docs/deploy-vps.md` — `NEXT_PUBLIC_*` é inlinado no build, então `pm2 restart` sozinho não basta.
- **Revisão das correções do QA (feita por mim, não aceita no escuro)**: li o diff inteiro (260 linhas em 22 arquivos) antes de commitar. Confirmei pessoalmente o achado mais sério — `public/images/worlds/taichi.jpg` **é uma foto de banco de imagens de uma mão segurando um celular**, e a legenda "Golden Rooster Stands on One Leg" estava chaveada nela desde a spec 033. Nenhuma legenda foi remendada numa foto errada; virou o blocker B20 e um teste que falha se aparecer outra legenda órfã.
- **Custo medido do `flags={flags}`** (bandeiras locais em vez do CDN pessoal de terceiro): +200 KB de chunks. Aceito — no build de produção deu **LCP 300 ms desktop / 184 ms mobile, CLS 0, 576 KB de JS transferido**, muito dentro do orçamento (§3), e elimina a única requisição a host de terceiro fora dos embeds.
- **Conferência dos links da loja produto a produto**: além do preço, o **nome** de cada página da Stripe bate com o do site (Bao Zhong e Jin Xuan custam ambos $10; só o preço não provaria nada). Os dois combos listam os chás dentro, com total $82,95 e $87,95.

## 2026-10-11

### Spec 035: deploy automático pela main (ADR 0018)

- **Pedido do dono**: o Ethan vai ganhar escrita no repositório e editar o site com o Claude dele; tudo que entrar na `main` tem que ir sozinho para a VPS.
- **feat(ci) — `.github/workflows/deploy.yml`**: push na `main` (ou disparo manual) → mesmos gates do PR (lint, typecheck, unitários, build, E2E) → SSH na VPS → conferência pública de `theredflyingdragon.com`. Fila única, nunca cancela um deploy no meio.
- **feat(ops) — `ops/deploy-vps.sh`** (instalado como `/usr/local/sbin/tai-tea-deploy`): build num git worktree de staging com o site no ar intocado, troca em segundos, health check de 60 s com **rollback automático**, `flock`, recusa commit fora da `main`, pula commit mais velho que o que está no ar, reinstala a si mesmo.
- **Por que staging**: o runbook antigo rodava `npm ci` (apaga o `node_modules`) e o build dentro da pasta que o pm2 serve, ~2 min de site instável. Testado antes: um build feito no staging e servido de outra pasta devolve a mesma página (14 seções, 10 links da Stripe, `/_next/image` 200). O Next grava a pasta do build em 3 campos de `required-server-files.json`; o script reescreve para a pasta do ar.
- **segurança — chave dedicada e travada**: `restrict,command="/usr/local/sbin/tai-tea-deploy"`. Testada: pedir shell, colar comando depois do sha, pedir sha fora da main e abrir túnel, tudo recusado. A host key da VPS vai fixa num secret (sem `StrictHostKeyChecking=no`), conferida contra a do próprio servidor. A chave privada só existe no secret `VPS_DEPLOY_KEY`.
- **incidente evitado, registrado**: o `/root/.ssh/authorized_keys` não terminava com quebra de linha, e o primeiro `echo >>` grudou a chave nova na linha da chave do projeto Matrizes, invalidando-a. Detectado na conferência seguinte e restaurado do backup (`/root/backup-deploy-2026-10-11/`) em menos de um minuto; as 5 chaves validadas com `ssh-keygen -lf`. O runbook agora avisa.
- **`quality.yml`** passa a ser chamável (`workflow_call`) e deixa de rodar sozinho na `main`, para os gates não rodarem duas vezes.
- **docs**: spec 035 (tríade), ADR 0018, `docs/deploy-vps.md` (automático é o caminho normal; manual vira plano B; rollback por `git revert`), ADR 0016 aponta para o 0018.
- **Decisão do dono**: a `main` **não** exige PR. O push do Ethan vai direto para o ar, passando só pelos testes.
- **PR #2 mergeado na `main`** (handoffs v1 e v2, loja, agendas, deploy automático). A produção deixa de rodar de `feat/033-content-handoff`: a VPS agora está na `main`.
- **Primeiro deploy automático verde** (run 38180099556): gates 1m16s, servidor 44 s, troca 2,5 s. Conferido: https 200, www 200, http 301, 14 seções, 10 links de compra, 0 links de reserva, 0 vazamento, pm2 com fuso de LA, 10 containers de pé. Disparo manual no mesmo commit respondeu "already live".

### Spec 036: o Ethan edita sozinho, sem burocracia

- **Primeiro merge real do Ethan** (PR #3, título do hero): o deploy travou porque 3 E2E conferiam o título antigo escrito à mão. E o modo "Auto" do Claude Code dele barrou o merge (ele fez pelo navegador).
- **Decisão do dono: "remova todas essas burocracias".** O `deploy.yml` não espera mais os testes: push na `main` vai direto para o servidor. A proteção que fica é a do servidor (build em staging + rollback). ADR 0018 emendado.
- **Testes reescritos para não brigar com o autor**: E2E leem os textos de `content/` (título, cartas, rótulos, preços); unitários de `home`, `shop` e `site` checam forma (preço legível, link `buy.stripe.com` único, nada de `book.stripe.com`, campos preenchidos), não a frase, a contagem nem o valor. Removidos os pinos de texto do handoff, do "sem magic" (ADR 0009, já superado) e das 5 pranchas placeholder.
- **Conferência pública do deploy** procura `/_next/static` em vez da frase "Join the Tea List".
- **`AGENTS.md`** ganha a seção curta "Editing and publishing this site" (editar, commitar, `git push origin main`; onde fica cada conteúdo; não publicar `book.stripe.com` nem dado privado da agenda). **`.claude/settings.json`** versionado com as permissões de push e testes.

### Spec 037: deploy à prova de falha

- **Pedido do dono**: "garanta que vai funcionar 100% ... cubra todos os fallbacks".
- **Reserva + vigia no servidor**: timer do systemd (`tai-tea-deploy sync`, a cada 5 min) publica a `main` se o site ficou para trás (por exemplo, GitHub Actions fora do ar) e reinicia o site se ele parar de responder; recria o app se o pm2 o perdeu.
- **Script do servidor v2** (`ops/deploy-vps.sh`): retries em fetch, `npm ci` e build; edição de texto reaproveita o `node_modules` do site no ar (não depende do npm); erro de build mostra as últimas 40 linhas no Actions; o timer desiste de um commit quebrado após 3 tentativas; trava de saída devolve a versão anterior se o script morrer no meio da troca; limpa `index.lock` órfão, recria staging corrompido, confere disco, tem timeout em tudo; só se autoatualiza se o script novo passar no `bash -n`.
- **`deploy.yml`**: até 4 tentativas de SSH quando a falha for de conexão.
- **Bug encontrado pelo teste e corrigido**: com a conexão do GitHub caída, um `echo` falhava com EPIPE e o `set -e` matava o deploy **entre a troca e o rollback**; no sandbox, o site ficou fora do ar. Corrigido com saída protegida (`say`) e a trava de saída. Sem esse teste, aconteceria em produção na primeira queda de conexão durante um deploy com falha.
- **10 cenários testados num sandbox real na VPS** (origem git própria, pm2 próprio, porta 3998; site real intocado o tempo todo). Lista em `docs/specs/037-deploy-a-prova-de-falha/tasks.md`.
- **Instalado em produção**: script v2 (v1 em `/root/backup-deploy-2026-10-11/`), timer habilitado, logrotate semanal (com `su root syslog`, exigido no Ubuntu). O arquivo de rollback mudou para `/var/lib/tai-tea-deploy/rollback-commit`.

## 2026-11-15

### Spec 038: endurecimento e manutenção da VPS

- **Pedido do Ethan** (revisão de segurança dele): fechar a porta 3000, olhar as outras portas, atualizar o sistema. **Dono**: "faça tudo e garanta que vai ficar tudo funcionando no final".
- **Porta 3000 fechada para a internet**, IPv4 e IPv6 (`ops/firewall-3000.sh` → `tai-tea-firewall`). Só o servidor e as redes Docker falam com ela. Volta sozinha no boot e a cada 5 minutos; testado removendo a regra de propósito. Antes: `http://72.61.59.26:3000` servia o site sem HTTPS, por fora do Caddy.
- **Manutenção**: 61 pacotes do Ubuntu (24.04.5, Docker 29.9.3, containerd 2.4, Node 22.23.5), pm2 7.1.2, Caddy 2.11.9, kernel 6.8.0-149 com reboot. Tudo voltou sozinho em 32 s. Os 19 endereços públicos da VPS respondem igual à linha de base tirada antes; a única diferença é a 3000 fechada.
- **Auditoria das outras portas** (nada alterado, são de outros projetos): o `/api/state` do banco-horas segue aberto sem login pelo IP; SSH aceita senha; n8n e CRM pedem senha mas em HTTP puro. Pendências do dono, em `docs/specs/038-endurecimento-vps/tasks.md`.
- **`.env.production` entra no `.gitignore`**: no servidor ele guarda a chave da Stripe e o repo é público.
- **Cópia de segurança** de volumes e configs em `/root/backup-upkeep-2026-11-15/`. Snapshot da Hostinger não foi possível tirar (sem acesso ao painel).

## 2026-11-19

- **feat(seo)** — Play 1 da teardown de concorrentes (ADR 0019): `app/sitemap.ts` e `app/robots.ts` (antes os dois davam 404), nova página `/gongfu-tea-san-francisco` (copy em `content/gongfu.ts`) com link no rodapé. Âncoras do menu agora levam de volta à home a partir de outra página (`lib/smoothScroll.ts`, rodapé com `/#secao`). Teste: `app/seo.test.ts`.

## 2026-12-07

### Spec 039: site único (a Tea Temple entra no Dragon)

- **Pedido do Ethan** (brief a partir da auditoria de marca da Hannah Vhugen): um site, um fluxo de reserva (escolher horário, depois pagar), uma oferta na frente: "Private & executive tea and movement immersion". entertheteatemple.com passa a redirecionar (301) para cá. Push em `main` autorizado no brief com todos os gates verdes.
- **docs** — spec 039 (`source-brief`, `requirements`, `design`, `tasks`); **ADR 0020** (site único; reverte o ADR 0017 e a regra de um preço só) e **ADR 0021** (horário antes do pagamento, no Cal.com).
- **feat(039) — página nova**, na ordem do brief: hero sem WebGL com uma foto horizontal; "Why me" (4 credenciais + selo da Silk & Jade); três trilhas (residências com a tabela de preços, executive retreats em faixa oxblood, bespoke events, virtual); como funciona (3 passos + a política sempre aberta); depoimentos num slider só (setas, swipe, teclado, sem autoplay, tag por experiência); "Taste it first"; About; aulas de Tai Chi; contato; Tea List.
- **feat(039) — reserva**: `SITE.cal` guarda os links do Cal.com; o popup só carrega no primeiro clique (`CalLink`). Cada "Pick a time" abre o seu evento pago (`quiet-cup`, `settle-in`, `the-full-temple`, `virtual-session`), criados no mesmo dia na conta do Ethan (B22). "Plan your event" leva ao formulário com "Bespoke Event / Wedding" já escolhido.
- **feat(039) — header e rodapé**: 5 âncoras + "Pick a time" sempre visível; sem overlay numerado e sem a caixa da Tea Temple. Rodapé com Instagram, The Third Steep, "Be a guest on the show", e-mail, Text Ethan, a linha da Silk & Jade, o aviso legal e o 988.
- **Fora**: loja e todo link para a Temple, Corporate, Two Doors, Practice, Yin & Yang, Reviews antigos, Connect, Events, o hero em WebGL e os componentes que só eles usavam. Kits de chá prontos em `content/home.ts`, desligados até o Ethan mandar os dados (B26).
- **Tea List**: continua uma lista só, no formulário `tea-list` da Temple, agora postando em `/tea-list` (o único caminho que o `netlify.toml` da Temple mantém fora do 301; um redirect descartaria o POST).
- **Verificação**: lint ✅ · typecheck ✅ · 137 unit ✅ · build ✅ · 21 E2E ✅ · desktop 1440 e celular 390 conferidos seção a seção, 0 px de overflow · popup do Cal.com abre no clique.
- **fix(039) — CLS do hero**: numa primeira visita o título do hero quebrava uma linha a mais até o Fraunces chegar (CLS 0,032 desktop, 0,035 tablet). Fallback próprio a 94,7% em `globals.css` (`adjustFontFallback: false`), `max-w` do h1 em `em` e 4 linhas reservadas abaixo de 414 px. Com as fontes atrasadas 1,5 s: CLS 0 em todos os tamanhos. LCP ao vivo 1204 ms desktop / 1200 ms mobile (linha de base 1332 / 1144).
- **Tea Temple aposentada**: o `netlify.toml` dela manda tudo para cá (301), menos `/tea-list` (200), onde o Tea List continua chegando. Conferido: POST com o formulário `tea-list` dá 200, com um formulário inexistente dá 404.

## 2026-12-30

### Tea List launch, part 1: signup connection and popup (both waiting for MailerLite)

- **Asked by Ethan**: move the Tea List to MailerLite, with a 10%-off popup.
- **feat(tea-list)**: `subscribe` posts to MailerLite's hosted form when `SITE.newsletter.mailerlite` is set. No secret key: the address answers other sites, so the form says "you're on the list" only when MailerLite accepted. Empty = Netlify, as before. The privacy page follows the same setting.
- **feat(popup)**: `components/shared/TeaPopup.tsx`, a native `<dialog>` around the same `TeaListForm`. Off (`HOME.teaPopup.enabled`). Closed = quiet for 30 days; joined, here or in the Tea List form = never again. Remembered in the visitor's browser only.
- **Tests**: every browser test starts as someone who already joined, so the popup never covers a page; `e2e/tea-popup.spec.ts` starts fresh. Chrome only: Safari and Firefox weren't installed.
- **To switch on**: fill in `mailerlite`, change the date on the privacy page, test a real signup, then set `enabled: true`.
