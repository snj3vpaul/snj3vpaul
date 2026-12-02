# Sanjeev K Paul — Personal Portfolio (Editorial Edition)

A standalone, dependency-free, one-page website. Designed to look and sound like an individual with a real career and real interests, rather than a generic generated technology template.

## Preview

Open `index.html` in a browser. The website consists of this HTML, `styles.css`, `script.js`, and `favicon.svg`.

## Deploy to Vercel

1. Upload the directory as a static website, or add the files to a dedicated project repository.
2. In Vercel, choose **Other** for the framework preset; leave the build command blank and set the output directory to `.`.
3. Deploy, then connect your domain.

**Do not overwrite your existing React/Vite portfolio repository blindly.** This is a standalone redesign, and the current production site was not changed.

## Content / assets

- Work, dates, credentials, and links were adapted from your public `snj3vpaul/snj3vpaul` portfolio source. FortiProxy entries are explicitly marked as **submitted for review**, not validated.
- The hero and cricket section now use original code-drawn visuals rather than photographs. No user portrait or cricket photograph is required for those sections. The entire hero uses one uninterrupted warm-ivory backdrop on desktop and mobile, with a typographic cryptography illustration integrated directly into the page.
- The typography uses Instrument Serif and DM Sans through Google Fonts, with system fallbacks. You may self-host licensed font assets if desired.
- Email, LinkedIn, GitHub, Medium, public research, and NIST references are real links. Contact opens the visitor's email application; there is no fake contact form or server.

## Customization

Edit words and links in `index.html`, tokens and styles in `styles.css`, and only lightweight interaction logic in `script.js`. No dependencies or build step are required.

## Editorial approach

No generic cybersecurity stock photos, fictitious dashboards, artificial counters, or unnecessary animations. The site uses real certification records, typographic asymmetry, a code-drawn cricket illustration, and a restrained cryptography motif only where it communicates something.

## Analytics

Vercel Web Analytics is loaded on every page (`index.html` and each `project-*.html`) with the plain-HTML snippet, the static-site equivalent of the `<Analytics/>` component:

```html
<script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };</script>
<script defer src="/_vercel/insights/script.js"></script>
```

Vercel serves `/_vercel/insights/script.js` only on deployments built after Analytics is enabled for the project, so redeploy after turning it on. `build-static.mjs` skips `/_vercel/` paths on purpose. Any new page needs the same two lines in its `<head>`.
