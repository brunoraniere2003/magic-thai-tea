# Spec 039 — Site único (a Tea Temple entra no Dragon) · Requirements

## Objetivo
Um site só (theredflyingdragon.com), um fluxo de reserva (**escolher horário → pagar → confirmado**) e uma oferta na abertura: *Private & executive tea and movement immersion*. A entertheteatemple.com passa a redirecionar (301) para cá. Fonte da copy: `source-brief.md` (brief do Ethan de 2026-12-07; a copy dele entra verbatim, ADR 0014). Decisões: ADR 0020 (fusão) e ADR 0021 (horário antes do pagamento).

Público que decide cada escolha de copy e design: fundadores, sócios, diretores de criação e anfitriões de bem-estar, 35–58 anos, SF/Bay Area. Querem economizar tempo, valor de longo prazo e credibilidade real. **Ninguém caça preço, ninguém preenche formulário pesado.**

## Requisitos (GIVEN-WHEN-THEN)

### 1. Página e ordem
**R1 — Ordem.** GIVEN a home WHEN carrega THEN as seções aparecem nesta ordem: hero (`#top`) · por que eu (`#lineage`) · três trilhas (`#book`) · como funciona (`#how`) · depoimentos (`#testimonials`) · prove primeiro (`#free`) · sobre (`#about`) · aulas de Tai Chi (`#classes`) · contato (`#contact`) · Tea List (`#tea-list`) · rodapé.
**R2 — Saem.** Team events (`#corporate`), Two ways in, Tea Ceremony, Tai Chi, Yin & Yang (vira "Tai Chi optional" nas trilhas), Shop, Connect e Events deixam a página.
**R3 — Health check.** O título "Join the Tea List" continua na home (o deploy e `docs/deploy-vps.md` procuram por ele).

### 2. Hero
**R4.** GIVEN o hero THEN mostra o título e o subtítulo do brief, o botão "Pick a time" para `#book` e o link "Planning for a team? Book a 15-min call" para a chamada de 15 min, e **uma** foto horizontal de mesa de chá, que é o único gesto ousado de design da página. Sem animação WebGL no hero.

### 3. Linhagem e endosso
**R5.** GIVEN `#lineage` THEN lista as quatro credenciais do brief, cada uma explicada em uma linha para quem nunca ouviu falar, sem numeração.
**R6.** GIVEN o endosso THEN aparece "Endorsed by Silk & Jade Teahouse" (grafia exata) como marca discreta (fio fino, versalete) com a linha de apoio, perto da linhagem, e a versão curta uma vez no rodapé. Logo só quando o Ethan mandar o arquivo (campo vazio = só texto).

### 4. Reserva
**R7 — Três trilhas + virtual.** GIVEN `#book` THEN há Private residences (três degustações com duração, o que é servido e preço do grupo, cada uma com "Pick a time"), Executive retreats (2 h · 6+ convidados · $125 por convidado · Tai Chi opcional, vindo de `SITE.gathering`; botão "Book a 15-min call"), Bespoke events ("Quoted per event", botão "Plan your event") e, abaixo e mais discreta, Virtual ($210, até 5 telas, 7 dias de antecedência, "Pick a time"). As quatro têm tratamentos visuais diferentes (nada de grade de cards iguais).
**R8 — Horário antes do pagamento.** GIVEN qualquer "Pick a time" WHEN clicado THEN abre o evento do Cal.com correspondente, onde o horário é escolhido e o pagamento acontece depois, dentro do Cal.com. Nenhum link do site leva a um checkout que cobre antes do horário.
**R9 — Fallback.** GIVEN que um evento pago ainda não existe no Cal.com THEN o botão aponta para a chamada de 15 min (gratuita), e o item vai para "Needs Ethan". Trocar um link é editar uma linha em `content/site.ts`.
**R10 — Leve.** GIVEN o Cal.com WHEN a página carrega THEN nenhum script do Cal.com é baixado. O popup só carrega no primeiro clique; com clique do meio, Cmd/Ctrl-clique ou sem JavaScript, o link abre o Cal.com numa aba nova. LCP e CLS não pioram.
**R11 — Evento pré-selecionado.** GIVEN "Plan your event" WHEN clicado THEN a página desliza até `#contact` e o campo "Event type" já vem em "Bespoke Event / Wedding".
**R12 — Como funciona.** GIVEN `#how` THEN mostra os três passos numerados (sequência real) e as cinco linhas da política de reserva, visíveis sem clicar.

### 5. Depoimentos
**R13.** GIVEN `#testimonials` THEN os seis depoimentos ficam num único carrossel: setas, arrastar no celular, teclado (setas e Tab), sem autoplay. Cada card: citação, nome, cargo (se houver) e etiqueta de experiência (se houver; vazia = escondida).
**R14.** Depoimentos são dado em `content/home.ts`: adicionar um não exige mexer em componente.

### 6. Resto da página
**R15 — Prove primeiro.** `#free` com a frase do brief e os dois botões (Instagram, The Third Steep no YouTube). O bloco "If cost is in the way" da Temple não vem.
**R16 — Sobre.** `#about` com os três parágrafos do brief, verbatim.
**R17 — Aulas.** O bloco "Upcoming Tai Chi Sessions" com "Ask to join a class" fica abaixo do Sobre.
**R18 — Contato.** O formulário continua o mesmo; os tipos de evento passam a ser: Private Residence, Executive Retreat, Bespoke Event / Wedding, Virtual, Other.
**R19 — Rodapé.** Instagram · The Third Steep (YouTube) com o link secundário "Be a guest on the show" (formulário de convidado) · e-mail · Text Ethan · a linha da Silk & Jade · o aviso (não é terapia, tratamento médico nem atendimento de crise) e o 988, sempre visíveis.

### 7. Loja e kits
**R20.** Sem item Shop, sem "Take the tea home", sem link para a loja da Temple. Os produtos ficam na Stripe, intocados.
**R21.** `HOME.starterKits` tem os três kits com preço, foto, link da Stripe e preço opcional "+ virtual session", todos vazios, atrás de `enabled: false`. Com a chave desligada nada aparece; ligada, só aparecem kits com preço e link preenchidos.

### 8. Navegação
**R22.** Header: Book · Why me · Reviews · About · Contact, e o botão "Pick a time" sempre visível. No celular, um menu simples com os mesmos cinco links: sem numeração, sem o card da Tea Temple.

### 9. Copy
**R23 — Sem negativas.** Toda copy autoral diz o que é, não o que não é. Única exceção: o aviso legal do rodapé. A copy verbatim do brief entra como está (ADR 0014) e as frases dele que têm negativa ficam listadas para o Ethan.
**R24 — Trocas do §7 do brief** aplicadas em todo lugar, inclusive em `/gongfu-tea-san-francisco`.
**R25 — Sentence case, sem "↗"/"→" em botão.** Links que abrem aba nova avisam isso a leitores de tela.

### 10. Domínio antigo
**R26.** GIVEN `https://entertheteatemple.com/<qualquer caminho>` ou `www.` THEN responde 301 para `https://theredflyingdragon.com/`.
**R27 — Uma lista só.** GIVEN um cadastro na Tea List do Dragon THEN ele continua caindo no formulário `tea-list` da Netlify, por um caminho que o 301 não pega (`/tea-list`). Um 301 descartaria o POST.
**R28.** Nenhum link visível do site aponta para entertheteatemple.com. (O endereço de envio da Tea List não é link.)
**R29 — SEO.** Título "Private tea and Tai Chi immersion in San Francisco | The Red Flying Dragon" e descrição nova. `/gongfu-tea-san-francisco` aponta para `/#book`.

### 11. Qualidade
**R30.** lint, typecheck, testes, build e E2E verdes antes do push. Foco visível, contraste AA, reduced motion respeitado, sem rolagem horizontal a 390 px.
**R31 — Privacidade.** Nenhuma foto com rosto de convidado sem consentimento: sai `tea-friends-smiling.jpg` da página.
