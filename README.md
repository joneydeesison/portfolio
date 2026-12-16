# Joneydee M. Sison — Portfolio

Live site: https://joneydeesison.github.io/portfolio/

A static, one-page portfolio (HTML, CSS and plain JavaScript, no build step), hosted on GitHub Pages.

## How to edit

| What you want to change | File |
|---|---|
| Description words, order of videos, which slider a video is in | `assets/js/projects.js` |
| Headline, bio, services, tools, contact text | `index.html` |
| Colors, fonts, spacing | `assets/css/style.css` |
| Videos | `videos/` (H.264 MP4, same name as in `projects.js`) |
| Preview images | `posters/` (JPG, same name as the video) |

Edit a file on GitHub (pencil icon), commit, and the site updates in about a minute.

## Adding a video

1. Export an MP4 (H.264, 1080p). Keep it under 90 MB (GitHub's limit is 100 MB per file).
2. Upload it into `videos/` and a still frame as a JPG into `posters/`, both with the same name, for example `my-new-ad.mp4` and `my-new-ad.jpg`.
3. In `assets/js/projects.js`, add a line like `{ file: "my-new-ad", ratio: "9:16", tags: ["Hook", "Captions", "CTA"] }` to a category.

## Contact form

The form sends messages through [FormSubmit](https://formsubmit.co) to joneydeesison20@gmail.com. The very first message triggers a one-time activation email from FormSubmit; click "Activate Form" in that email and every message after that is delivered.
