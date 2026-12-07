# Spec 039 — Site único · Tasks

> Executada em 2026-12-07 a partir do brief do Ethan (`source-brief.md`). Push em `main` autorizado no próprio brief, com todos os gates verdes.

## 1. Documentos
- [x] `source-brief.md` (cópia integral), `requirements.md` (R1–R31), `design.md`.
- [x] ADR 0020 (site único; reverte o ADR 0017 e a regra de um preço só) e ADR 0021 (horário antes do pagamento; reverte o pay-first na Stripe).

## 2. Conteúdo
- [x] `content/site.ts`: nav de 5 âncoras + "Pick a time"; `SITE.cal` (5 links, todos no intro call até os eventos pagos existirem); `partner` (Silk & Jade); `disclaimer` + `crisisLine`; `social`; `newsletter.url` → `/tea-list`; SEO novo.
- [x] `content/home.ts` reescrito na ordem do brief: hero, linhagem, três trilhas + virtual, como funciona, depoimentos (com tag), taste it first, kits (desligados), about, aulas, contato, Tea List.
- [x] `content/gongfu.ts`: CTAs para `/#book` e para o intro call; copy sem negativas.
- [x] Fora: practices, yin & yang, corporate, two doors, booking policy antiga, reviews, connect, events, shop.

## 3. Componentes
- [x] Novos: `Lineage`, `Book`, `HowItWorks`, `Testimonials` (slider: setas, swipe, teclado, sem autoplay), `TasteFirst`, `StarterKits`; compartilhados `CalLink` (popup do Cal.com carregado no 1º clique, link normal de reserva), `PresetEventLink`, `AnchorLink`; `lib/booking/calLink.ts`.
- [x] Reescritos: `Hero` (sem WebGL; foto horizontal), `Header` (sem overlay numerado, sem caixa da Tea Temple, "Pick a time" sempre visível), `Footer` (Silk & Jade, The Third Steep + "Be a guest on the show", aviso + 988 sempre visíveis), `Contact`, `ContactForm` (tipos de evento novos; preset vindo de "Plan your event").
- [x] Removidos: seções antigas, `HeroCanvas`/`HeroDragonFire`/`HeroPoster`/`HeroContent`, `heroMode`, `BookingPolicy`, `CalendarEmbed`, `Emblem`, `TiltCard`, `webgl/cards/emblems.ts`.

## 4. Testes
- [x] Unit: `content/home.test.ts` (alvos do Cal, preços do brief, sem travessão nem negativa na nossa copy, nada da Tea Temple fora do Tea List, kits só com preço + Stripe), `content/site.test.ts`, `lib/booking/calLink.test.ts`, `subscribe.test.ts` (`/tea-list`).
- [x] E2E: hero → `#book` e intro call; 4 "Pick a time" no Cal; "Plan your event" preenche o tipo; slider por seta e teclado; ordem das seções; preço só em `#book`/`#how`; nenhum link para a Tea Temple; menu do celular abre, lista e fecha com Esc; sem overflow a 375 px.
- [x] Gates: lint ✅ · typecheck ✅ · 136 unit ✅ · build ✅ · 21 E2E ✅.

## 5. Verificação visual
- [x] Desktop 1440 e celular 390, seção a seção; 0 px de overflow. Ajustes: depoimentos alinhados ao título, política em colunas, botões do "Taste it first" em uma linha.
- [x] Popup do Cal.com abre no clique, com o calendário.

## 6. No ar
- [ ] Push em `main`; conferir o site ao vivo (curl + navegador); screenshots desktop e celular para o Ethan.
- [ ] LCP/CLS ao vivo contra a linha de base (desktop 1332 ms / 0,002 · mobile 1144 ms / 0).
- [ ] Tea Temple: `netlify.toml` com `/tea-list` (200) antes do `/*` 301 → `https://theredflyingdragon.com/`; conferir raiz, caminho, `www` e o POST do Tea List.

## 7. Pendências do Ethan
Em `docs/blockers.md` (B22–B30).
