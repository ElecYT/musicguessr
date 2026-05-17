# MusicGuessr

MusicGuessr is a static prototype for a music-trivia guessing game inspired by map-drilling games. Players hear a short generated music-style clip, then click from broad genres into subgenres, artists, and songs. The deeper the correct guess, the more points they earn.

## Features

- Eight top-level genre families: Pop, Hip-Hop, Rock, Electronic, R&B / Soul, Country, Jazz, and Latin.
- Drill-down answer tree from genre → subgenre → artist → song.
- Five-round score loop with streak bonuses.
- Browser-native Web Audio clips that suggest style without shipping copyrighted music files.
- Responsive single-page layout that runs without a build step.

## Run locally

Open `index.html` directly in a browser, or serve the folder with any static server:

```bash
python3 -m http.server 4173
```

Then visit <http://localhost:4173>.
