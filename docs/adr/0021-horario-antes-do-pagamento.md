# ADR 0021 — Reserva: escolher o horário, depois pagar (Cal.com + Stripe)

- **Status:** Aceito (brief do Ethan, 2026-12-07, §5)
- **Data:** 2026-12-07
- **Reverte:** o fluxo da Temple de 2026-11-12 ("pague no link da Stripe, depois escolha o horário num evento grátis e escondido do Cal.com").

## Contexto
O fluxo anterior existia por um motivo: o formulário de pagamento do Cal.com **não tem campo de cupom**, e os códigos da Stripe (FIRSTSTEEP, SECONDSTEEP, TEMPLE-FAM-…) só funcionam nos links da Stripe. O Ethan decidiu que horário primeiro vale mais que o cupom no próprio fluxo.

## Decisão
- Todo "Pick a time" abre um evento **pago** do Cal.com (app da Stripe já conectado: os eventos `quiet-cup-2`, `settle-in-2`, `full-temple-2` cobram $130/$220/$320 hoje). O horário é escolhido, o pagamento vem em seguida dentro do Cal.com, e a reserva só confirma paga.
- Um evento por degustação, com preço **do grupo** (1–5 convidados), como o brief pede: Quiet Cup $130, Settle In $220, The Full Temple $320, Virtual $210 (aviso mínimo de 7 dias). Os 15 eventos pagos por tamanho de grupo e os eventos grátis de redirecionamento da Stripe deixam de ser usados.
- Os links vivem em `SITE.cal` (`content/site.ts`). Os quatro eventos foram criados em 2026-12-07: `quiet-cup`, `settle-in`, `the-full-temple`, `virtual-session`. Se um sair do ar, o botão volta para a chamada grátis de 15 min (fallback do brief).
- O popup do Cal.com só carrega no clique (`components/shared/CalLink.tsx`): zero script de terceiro no carregamento, LCP e CLS intactos. Sem JavaScript, é um link comum.

## Consequências
- Cupons deixam de funcionar no fluxo do site. Quem tiver código precisa de um link da Stripe mandado pelo Ethan, ou de um evento do Cal.com com preço já descontado.
- A preço de grupo, um grupo de 5 paga o mesmo que um de 2. Na Temple, o preço subia com o grupo (até $675). Decisão do Ethan no brief; anotada em "Needs Ethan" para ele confirmar.
- `AGENTS.md` mantém a proibição de link `book.stripe.com` no site.
