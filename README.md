  # Rivora — Homepage do ateliê de mesas

Next.js 15 (App Router) · TypeScript · Tailwind 3 · GSAP + ScrollTrigger · Lenis · Zustand.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Landing page de uma só página. A única ação do visitante é falar no WhatsApp (comprar uma mesa pronta
ou encomendar uma por medida). Não há carrinho, checkout, conta, pesquisa nem newsletter.

Ordem: Hero · 01 Prontas a entregar · 02 Sob medida · 03 Materiais · 04 Processo · 05 O Ateliê ·
06 FAQ · 07 Contacto · Rodapé. Única página extra: `/privacidade` (e `/en/privacidade`).

## Onde mexer

| O quê | Ficheiro |
|---|---|
| **Número de WhatsApp** e função que gera os links `wa.me` | `lib/whatsapp.ts` |
| Mensagens pré-preenchidas do WhatsApp (PT/EN) | `lib/i18n/dictionaries/{pt,en}.ts` → `whatsapp` |
| Tokens (cores, tipografia, espaçamento) | `tailwind.config.ts`, `app/globals.css` |
| Nome do ateliê, imagem do hero | `lib/site.ts` |
| Textos do site em português / inglês | `lib/i18n/dictionaries/pt.ts` / `en.ts` |
| Política de privacidade | `lib/i18n/dictionaries/{pt,en}.ts` → `privacy` |
| Produtos (mock com a forma da Storefront API) | `data/products.json`, traduções em `data/products.en.json` |

## Dados por preencher

- Tudo o que no código está marcado `REVER (dono)` precisa de confirmação: número de WhatsApp,
  ano e localidade do ateliê, e a política de privacidade (responsável, prazos de conservação, alojamento).
- **Valores entre `[ ]` não aparecem no site** (`isPlaceholder()` em `lib/site.ts`): medidas `[C×L×A cm]` e
  madeira `[espécie]` dos produtos, preço `amount: null`, ano `[Ano]` e localidade `[Localidade]`.
  Basta preencher o valor para a linha passar a aparecer.
- Para marcar uma peça como vendida: `availableForSale: false` no produto e na variante (o botão passa a "Vendida").
- **Imagens em falta:** o componente `<Media>` sem `src` mostra um bloco areia marcado "FOTO: …"
  (Sob medida e etapas 01–03 do Processo). Basta passar `src`.

## Idiomas (PT / EN)

- Português na raiz (`/`), inglês em `/en`. O `middleware.ts` reescreve `/…` para a rota interna `app/[lang]/`; `/pt/…` redireciona para `/…`.
- Seletor PT / EN no cabeçalho e no menu; mantém a página atual.
- `en.ts` tem de ter exatamente a mesma forma que `pt.ts` (o TypeScript avisa se faltar algum texto).
- Na Shopify, os produtos traduzidos vêm de `@inContext(language: EN)`; aqui são simulados com `data/products.en.json`.

## Notas

- Menu horizontal a partir de 1280px; abaixo disso, botão "Menu".
- No mobile, o WhatsApp é uma barra fixa no fundo do ecrã (não flutua por cima do conteúdo).
- Rotas inexistentes mostram a página "não encontrada" no idioma certo (`app/[lang]/[...rest]`).
- O reveal do título do hero é CSS; as restantes entradas usam GSAP/ScrollTrigger (`[data-reveal]`).
- `prefers-reduced-motion`: Lenis e animações de entrada desativados.
