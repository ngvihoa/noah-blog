# Nguyen Viet Hoa — CV

Single one-page English CV built from `cv.tex` using `resume.cls`:

- **Nguyen-Viet-Hoa-CV.pdf** — entrypoint **cv.tex**; balanced across frontend, mobile, and backend engineering work for Software Developer, Full-Stack Developer, and Frontend Developer applications.

The legacy **cv_4.tex** is retained unchanged.

## Build

Requirements: Tectonic (or TeX Live with `latexmk` and `pdfLaTeX`, Computer Modern fonts, `geometry`, `hyperref`, and `tabularx`). No remote images, custom font binaries, or shell escape are needed.

From this directory:

```sh
tectonic -X compile --outdir build --keep-logs cv.tex
cp build/cv.pdf Nguyen-Viet-Hoa-CV.pdf
```

Or with `latexmk`:

```sh
latexmk -norc -pdf -no-shell-escape -interaction=nonstopmode -halt-on-error -file-line-error -outdir=build cv.tex
cp build/cv.pdf Nguyen-Viet-Hoa-CV.pdf
```

## Website download

The CV is offered as a direct download button in the site header and on the Contact page:

- `/cv/Nguyen-Viet-Hoa-CV.pdf`

The source PDF lives in this directory. `src/data/cv.json` defines the label and filename for both the UI and the sync script. `npm run cv:sync` validates and copies the active PDF into `public/cv/` (and cleans stale PDFs). `npm run dev` and `npm run build` run this step automatically. Do not edit generated copies; rebuild the source PDF, then run `npm run cv:sync` to refresh downloads.
