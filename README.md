# MusicGuessr

MusicGuessr is a static prototype for a music-trivia guessing game inspired by map-drilling games. Players hear a configured song preview clip, then click from broad genres into subgenres, styles, artists, and songs. The deeper the correct guess, the more points they earn.

## Features

- Ten top-level genre families with a flat, readable `catalog.js` data model.
- Drill-down answer tree from genre → subgenre → style → artist → song.
- Search across genres, styles, artists, and songs so a larger catalog stays navigable.
- Five-round score loop with streak bonuses.
- Real-audio-ready playback through per-track `clipUrl` values instead of generated synth placeholders.
- Responsive single-page layout that runs without a build step.

## Run locally

Serve the folder with any static server so the ES module imports load correctly:

```bash
python3 -m http.server 4173
```

Then visit <http://localhost:4173>.

## Audio strategy

The app no longer generates fake synth clips. Each track in `catalog.js` has a `clipUrl` field. When that value points to a licensed local file or preview URL, the player uses the browser's native audio element.

Recommended options for real song audio:

1. **Licensed local clips** — best production choice. Store cleared 10–30 second excerpts in `audio/` and set `clipUrl: './audio/file.mp3'`. This gives the game stable playback, predictable volume, and no dependency on third-party preview availability.
2. **Apple Music previews** — good mainstream preview option. The Apple Music API exposes catalog song data and includes Preview objects, but it requires developer-token setup and compliance with Apple Music terms.
3. **Deezer previews** — practical prototype option. Deezer track data commonly includes preview URLs, but API access, CORS behavior, and commercial/game use should be verified before launch.
4. **Jamendo / Creative Commons tracks** — best rights-friendly public prototype option. Jamendo provides independent music and track audio fields through its API, so it is easier to build a public demo without major-label licensing.
5. **Spotify previews** — not recommended as the main playback source. Spotify's track `preview_url` can be null, and Spotify documents that preview clips cannot be used as a standalone service.

Useful starting docs:

- Apple Music API: <https://developer.apple.com/documentation/AppleMusicAPI>
- Deezer API: <https://developers.deezer.com/api>
- Jamendo API tracks endpoint: <https://developer.jamendo.com/v3.0/tracks>
- Spotify Get Track reference: <https://developer.spotify.com/documentation/web-api/reference/get-track>

## Growing the catalog

Add rows to `tracks` in `catalog.js` rather than hand-writing nested UI data. The app derives the browse tree automatically from these fields:

```js
{
  genre: 'Electronic',
  subgenre: 'House',
  style: 'French House',
  artist: 'Daft Punk',
  title: 'One More Time',
  hint: 'Filtered disco loop, four-on-the-floor kick, and euphoric vocoder hook.',
  clipUrl: './audio/one-more-time-preview.mp3'
}
```

That keeps the source readable as the catalog grows and lets search handle the extra depth.
