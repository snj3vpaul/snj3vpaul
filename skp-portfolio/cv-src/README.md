# cv.pdf source

`cv.html` is the source of `../cv.pdf` and `../public/cv.pdf`. It uses the site's self-hosted fonts and a print-friendly light version of the site palette. Ligatures are off so ATS text extraction reads "fi"/"fl" correctly.

Fonts in `fonts/` are static instances of the site's variable fonts (Chrome embeds variable fonts as Type 3, which some ATS parsers read badly).

Rebuild from `skp-portfolio/`:

```sh
google-chrome --headless=new --no-pdf-header-footer --print-to-pdf=cv.pdf "file://$PWD/cv-src/cv.html"
cp cv.pdf public/cv.pdf
```
