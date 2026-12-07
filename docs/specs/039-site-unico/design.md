# Spec 039 — Site único · Design

## Onde mora cada coisa
| O quê | Onde |
|---|---|
| Copy de todas as seções, depoimentos (com etiqueta), degustações e preços, kits (atrás de `enabled`) | `content/home.ts` |
| Nav, botão "Pick a time", links do Cal.com por evento, Instagram/YouTube/formulário de convidado, Silk & Jade, aviso legal, SEO, `gathering`, destino da Tea List | `content/site.ts` |
| Popup do Cal.com (carrega no clique) | `components/shared/CalLink.tsx` + `lib/booking/calLink.ts` |
| "Plan your event" → contato com tipo pré-selecionado | `components/shared/PresetEventLink.tsx` (evento `contact:event-type`, ouvido pelo `ContactForm`) |
| Seções novas | `components/sections/home/{Hero,Lineage,Book,HowItWorks,Testimonials,TasteFirst,StarterKits}.tsx` |

## Decisões de forma
- **Hero (o gesto ousado):** título grande em Fraunces alinhado à esquerda, subtítulo e botões ao lado no desktop, e a foto da mesa de chá numa faixa cinemascope (2,39:1 no desktop, 4:3 no celular) de ponta a ponta, entre dois fios de latão. A foto é o LCP: `priority`, `sizes=100vw`. O vapor (`.hero-steam`) fica por cima. Sai o fluido WebGL (pesado, e o Design Direction já pedia "só vapor e revelações lentas").
- **Linhagem:** lista de definição em régua (fios finos), sem cards nem números. O endosso é um selo de fio duplo com "Silk & Jade Teahouse" em versalete.
- **Trilhas, quatro tratamentos:** Private residences em papel (o livro-razão que era da Temple), com uma linha por degustação; Executive retreats numa faixa sólida de oxblood com os termos grandes; Bespoke em texto corrido com fio; Virtual numa tira baixa e discreta.
- **Como funciona:** 一 二 三 (a numeração da Temple) e a política como lista sempre aberta.
- **Depoimentos:** `scroll-snap` nativo (arrastar de graça no celular), setas que rolam um card, teclado via setas na trilha focável, botões desabilitados nas pontas, sem autoplay.
- **Header:** sem GSAP no menu. Desktop: 5 links + "Pick a time". Celular: marca, "Pick a time" e "Menu", que abre uma folha simples com os 5 links e "Text Ethan"/e-mail.
- **Cal.com:** o stub oficial do embed é injetado só no primeiro clique; `Cal("modal", { calLink })`. Se o script falhar, abre o link numa aba nova. `href` real sempre presente (progressivo).
- **Tea List:** `SITE.newsletter.url` = `https://entertheteatemple.com/tea-list`. Na Temple, `netlify.toml` reescreve `/tea-list` (200) antes do 301 geral, então o POST nunca é redirecionado.

## Arquivos que saem
`Corporate`, `TwoDoors`, `Practice`, `YinYang`, `Reviews`, `Shop`, `Connect`, `Events` e o hero animado (`HeroCanvas`, `HeroDragonFire`, `HeroPoster`, `HeroContent`, `heroMode`). Ficam no histórico do git.

## Testes
- Unidade: `calLink` (URL → `usuario/evento`), regras de conteúdo (sem negativas fora da lista verbatim, sem link para a Temple, kits desligados e vazios, todo "Pick a time" aponta para o Cal.com), carrossel (setas), contato pré-selecionado.
- E2E: ordem das seções, header, preços só em `#book`/`#how`, contato com o tipo novo, Tea List.
- Perf: LCP/CLS medidos antes (site no ar) e depois, mesmo script.
