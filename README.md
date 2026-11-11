# Lucio Neru Portfolio

Interactive 3D portfolio website built as a standalone HTML page with Three.js, GSAP, Tone.js, and Tailwind CSS.

## Run locally

Because the site loads local artwork and audio assets, serve the folder with a local web server:

```powershell
python -m http.server 5500
```

Then open <http://127.0.0.1:5500/>.

## Deploy with Vercel

Import this repository into Vercel with the following settings:

- Framework preset: **Other**
- Build command: leave blank
- Output directory: `.`
- Install command: leave blank

The site is served from `index.html`.

The local MP3 is intentionally excluded from this repository. The speaker interface remains visible but disables playback when the audio file is not present.
