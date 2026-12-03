# Portfolio — Raphael Ornellas

https://rsornellas.github.io

Next.js 16 (App Router, static export) + GSAP 3 (ScrollTrigger, SplitText, ScrambleText, DrawSVG, Flip, TextPlugin) + Lenis. PT/EN com toggle.

## Rodar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # gera o site estático em out/
```

## Onde mexer

- Textos: `src/content/pt.ts` e `src/content/en.ts` (mesma estrutura, tipada em `types.ts`).
- Links, e-mail, foto e stack do marquee: `src/content/site.ts`.
  - Foto: coloque `public/raphael.jpg` e defina `photo: "/raphael.jpg"`. Sem foto, o hero mostra o monograma "RO".
- CV para download: `public/cv/Raphael_Ornellas_CV.pdf`.
- Seções: `src/components/*` (uma por arquivo). Plugins GSAP registrados em `src/lib/gsap.ts`.
- Toda animação respeita `prefers-reduced-motion` (via `gsap.matchMedia`).

## Deploy

Push na `main` dispara `.github/workflows/deploy.yml`, que roda `npm run build` e publica `out/` no GitHub Pages.
