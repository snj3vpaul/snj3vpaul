#!/bin/sh
# Builds cv-general.pdf (served on the site), cv-grc.pdf and cv-prodsec.pdf.
set -e
cd "$(dirname "$0")"
for v in general grc prodsec; do
  pdflatex -interaction=nonstopmode -jobname=cv-$v "\def\variant{$v}\input{cv.tex}" >/dev/null
  pdflatex -interaction=nonstopmode -jobname=cv-$v "\def\variant{$v}\input{cv.tex}" >/dev/null
done
cp cv-general.pdf ../cv.pdf && cp cv-general.pdf ../public/cv.pdf
rm -f *.aux *.log *.out
