# cv.pdf source

`cv.tex` is the LaTeX source of `../cv.pdf` and `../public/cv.pdf` (layout of the Jan 2026 CV: Latin Modern, centred header, ruled section headings, right-aligned dates). `\pdfgentounicode=1` and no hyphenation keep ATS text extraction clean.

Needs TeX Live (`latex-base`, `latex-recommended`, `latex-extra`, `lmodern`). Run `./build.sh` to build and copy the PDF to the site.
