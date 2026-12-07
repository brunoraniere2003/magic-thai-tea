# ADR 0020 — Um site só: a Tea Temple entra no Dragon

- **Status:** Aceito (brief do Ethan, 2026-12-07, `docs/specs/039-site-unico/source-brief.md`)
- **Data:** 2026-12-07
- **Reverte:** ADR 0017 ("loja entra, serviços seguem pessoais") e a regra do `AGENTS.md` de que este site mostra um preço só.

## Contexto
Quem chega pelo dot.card ou pelo Instagram vê dois sites e não sabe qual abrir. A auditoria de marca da Hannah Vhugen e o plano do Ethan pedem um site, um fluxo de reserva e uma oferta.

## Decisão
- theredflyingdragon.com passa a ser o único site. Degustações (1–5), retiros executivos (6+), eventos sob medida e sessões virtuais são vendidos aqui, **com preço na página**.
- A loja some por enquanto. Os produtos ficam na Stripe. Os kits iniciais ficam prontos em `content/home.ts`, atrás de `starterKits.enabled`.
- entertheteatemple.com responde 301 para `https://theredflyingdragon.com/` em qualquer caminho, pela Netlify (`netlify.toml` do repo da Temple). A VPS não é tocada.
- A Tea List continua sendo **uma** lista, o formulário `tea-list` da Netlify. O Dragon passa a postar em `https://entertheteatemple.com/tea-list`, caminho reescrito (200) antes do 301, porque a Netlify descarta o corpo de um POST redirecionado.
- O `index.html` da Temple fica no repo, sem ser servido: a Netlify ainda precisa dele para reconhecer o formulário `tea-list`, e o `check.mjs` continua conferindo o preço de grupo. Desfazer o redirect é apagar duas regras.

## Consequências
- `AGENTS.md` e `~/Projects/CLAUDE.md` mudam: preços moram aqui; a Temple é só redirect + caixa de entrada da Tea List.
- O carrinho, o checkout da loja (função Netlify) e o fluxo "pague primeiro" da Temple deixam de ser alcançáveis.
- A página de busca `/gongfu-tea-san-francisco` (ADR 0019) aponta para `/#book`.
