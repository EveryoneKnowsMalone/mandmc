# Happy 24th Wedding Anniversary

A luxury, cinematic digital anniversary experience — a premium online card you can open in any browser or deploy to GitHub Pages / Vercel with **zero build step**.

Built with **HTML5**, **CSS3**, and **vanilla JavaScript** only.

## Quick start

1. Open `index.html` in your browser — or use a simple local server if you prefer.
2. Click **Begin Our Journey** to enter the site and start music (browsers block autoplay until a click).

## Customize

All content lives in the **`CONFIG`** object at the top of `script.js`:

| Setting | Purpose |
|--------|---------|
| `coupleNames` | Names on welcome, hero, and closing |
| `weddingDate` | `YYYY-MM-DD` for the live counter |
| `weddingDateDisplay` | Formatted date on the welcome screen |
| `musicPath` | Path to looping background music |
| `images.*` | Welcome / hero / closing backgrounds |
| `gallery` | Slideshow photos + captions |
| `loveStory` | Story paragraphs |
| `letter` | Special message / letter |
| `quotes` | Quote cards |
| `milestones` | Timeline chapters |

### Assets to add

```
assets/
├── music.mp3              ← your song
├── images/
│   ├── welcome.jpg
│   ├── hero.jpg
│   └── closing.jpg
└── gallery/
    ├── photo1.jpg
    ├── photo2.jpg
    ├── photo3.jpg
    ├── photo4.jpg
    └── photo5.jpg
```

Until photos are added, elegant gradient placeholders are shown. Music simply stays silent if `music.mp3` is missing.

## Features

- Full-screen welcome with glowing **Begin Our Journey** button
- Cinematic fade / blur / zoom transition into the site
- Background music with fade-in, mute, and volume slider
- Subtle floating sparkles, hearts, and shimmer particles
- Live years · months · days · hours · minutes · seconds counter
- Love story, letter, quotes, and timeline sections
- Luxury photo slideshow (autoplay, dots, arrows, swipe, keyboard, lazy load)
- Responsive layout with scroll-reveal animations

## Deploy

### GitHub Pages

1. Push this folder to a GitHub repository.
2. **Settings → Pages → Deploy from branch** → choose `main` (root).
3. Visit `https://<user>.github.io/<repo>/`.

### Vercel

1. Import the repository in Vercel.
2. Leave build settings empty (static).
3. Deploy — open the provided URL.

## Project structure

```
/
├── index.html
├── styles.css
├── script.js
├── README.md
└── assets/
    ├── music.mp3
    ├── images/
    └── gallery/
```

## Notes

- Google Fonts (Cormorant Garamond + Outfit) load from the network; the site still works offline with system font fallbacks.
- Respects `prefers-reduced-motion` for visitors who prefer less animation.

Made with love for a love that lasts.
