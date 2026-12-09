# cv.pdf source

`cv.tex` is the LaTeX source of `../cv.pdf` and `../public/cv.pdf` (layout of the Jan 2026 CV: Latin Modern, centred header, ruled section headings, right-aligned dates). `\pdfgentounicode=1` and no hyphenation keep ATS text extraction clean.

It has one switch, `\variant`, with three versions. The facts are identical in all; only the headline, summary, skills order and publication line change:

- `general`: the copy served on the website
- `grc`: GRC / security compliance roles
- `prodsec`: product security / cryptographic validation roles

Needs TeX Live (`latex-base`, `latex-recommended`, `latex-extra`, `lmodern`). Run `./build.sh` to build all three and copy the general one to the site. One version by hand:

```sh
pdflatex -jobname=cv-grc "\def\variant{grc}\input{cv.tex}"
```
