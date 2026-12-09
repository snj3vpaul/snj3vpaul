#!/bin/sh
# Builds cv.pdf and copies it to the site (../cv.pdf, ../public/cv.pdf).
set -e
cd "$(dirname "$0")"
pdflatex -interaction=nonstopmode cv.tex >/dev/null
pdflatex -interaction=nonstopmode cv.tex >/dev/null
cp cv.pdf ../cv.pdf && cp cv.pdf ../public/cv.pdf
rm -f *.aux *.log *.out
