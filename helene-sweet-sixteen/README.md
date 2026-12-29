# Helene's Sweet Sixteen

A responsive, static birthday site made with HTML, CSS and vanilla JavaScript. No build step, framework, backend, or paid service is required. All personalization is in `config.js`.

## Personalize it

1. Open `config.js` and edit the name, age, event year, dates, birthday and surprise messages, song details, palette, and 16 card messages.
2. Set `countdownTarget` to the date and time you want the countdown to reach. Date/time strings without a timezone use the visitor's local time.
3. Add an audio file at `assets/music/birthday-song.mp3`, or update `musicFile` to match your filename. Playback starts only after the visitor presses Play.
4. Update the displayed event year in `eventYear` if needed.

The starter countdown date is **1 January 2027** because the actual celebration date was not provided. Change it in `config.js`. There are no photos or image assets.

## Preview locally

The music player needs the site to be opened over HTTP. Browsers can block audio files when `index.html` is opened directly as a `file://` URL.

On Windows, open PowerShell in this project folder and run:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser. Alternatively, use GitHub Pages or another static web server. No compilation is needed.

## Publish with GitHub Pages

1. Sign in at [GitHub](https://github.com/) and create a new repository.
2. Upload the contents of this folder (`index.html`, `config.js`, `README.md`, `css/`, `js/`, and `assets/`) to the repository's `main` branch. Keep `index.html` at the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then press **Save**.
6. Wait for the Pages deployment to finish. Open the public URL shown on the Pages settings page. Project sites are normally published at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

All site links and asset paths are relative, so the project works from a GitHub Pages repository subpath.

## Interactions

- Countdown, smooth anchor scrolling, scroll reveals, responsive mobile navigation, and light/dark theme toggle.
- Sixteen keyboard-accessible 3D flip cards, with each personal note editable in `config.js`.
- Local audio player with play/pause, seek, time, and volume controls.
- Full-screen birthday surprise with confetti, close button, Escape support, and focus handling.
- Click the large HELENE title three times in quick succession for a small sparkle Easter egg.
- Honors `prefers-reduced-motion`.

## Files

```text
helene-sweet-sixteen/
├── index.html
├── config.js
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    ├── music/
    └── icons/
```
