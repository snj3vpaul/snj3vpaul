# cv.pdf source

`cv.tex` is the LaTeX source of `../cv.pdf` and `../public/cv.pdf` (same layout as the Jan 2026 CV: Latin Modern, centred header, ruled section headings, right-aligned dates). It sets `\pdfgentounicode=1` and turns off hyphenation so ATS parsers read clean text.

Needs a standard TeX Live (`latex-base`, `latex-recommended`, `latex-extra`, `lmodern`). Rebuild from `skp-portfolio/cv-src/`:

```sh
pdflatex cv.tex && pdflatex cv.tex
cp cv.pdf ../cv.pdf && cp cv.pdf ../public/cv.pdf
```
