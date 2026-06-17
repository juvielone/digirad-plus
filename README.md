# DigiRad+ Website — Assessment 3

## File Structure
```
digirad/
├── index.html        — Home page
├── shows.html        — Programme schedule + dynamic now-playing
├── music.html        — AJAX audio player + XML playlist
├── gallery.html      — CSS/JS image gallery with lightbox
├── style.css         — Main external stylesheet (all pages)
├── script.js         — Nav, now-playing, AJAX player, lightbox
├── playlist.xml      — XML data for audio player
├── playlist.dtd      — DTD schema for XML validation
├── images/           — Add gallery-1.jpg to gallery-10.jpg + thumb1.jpg to thumb5.jpg
└── audio/            — Add track1.mp3 to track5.mp3
```

## Before Submission — Swap These Placeholders
- `images/gallery-1.jpg` through `gallery-10.jpg` — your gallery photos
- `images/thumb1.jpg` through `thumb5.jpg` — track thumbnail images
- `audio/track1.mp3` through `track5.mp3` — actual audio files
- Logo: replace `.logo-text` div in header with `<img>` tag if you have transparent PNG

## Running Locally
- Open in VS Code
- Install Live Server extension
- Right-click index.html → Open with Live Server
- AJAX player requires Live Server (won't work via file://)

## Browsers to Test (Assessment requirement)
- Chrome, Firefox, Microsoft Edge, Opera
