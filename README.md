# MusicGuessr

MusicGuessr is a static prototype for a music-trivia guessing game inspired by map-drilling games. The app now loads real song preview metadata at runtime, then asks players to drill from broad genres into subgenres, styles, artists, and songs. The deeper the correct guess, the more points they earn.

## Features

- Runtime catalog loading from the iTunes Search API instead of manually collecting audio files.
- Automatically populated artists, song titles, album metadata, artwork URLs, iTunes links, and preview audio URLs.
- Curated genre/subgenre/style seed queries so the game keeps a readable taxonomy while artists and songs come from the API.
- Drill-down answer tree from genre → subgenre → style → artist → song.
- Search across genres, styles, artists, songs, albums, and source genres so a larger generated catalog stays navigable.
- Five-round score loop with streak bonuses.
- Browser-native preview playback with iTunes attribution and outbound song links.

## Run locally

Serve the folder with any static server so the ES module imports and API calls load correctly:

```bash
python3 -m http.server 4173
```

Then visit <http://localhost:4173>.

## Why iTunes Search API?

The prototype uses the iTunes Search API because it is the lowest-friction way to populate both metadata and playable preview audio from a static web app:

- No OAuth or backend token broker is required.
- Song results include `artistName`, `trackName`, `collectionName`, `primaryGenreName`, artwork, an iTunes page URL, and `previewUrl`.
- The API supports `media=music` and `entity=song`, which keeps responses focused on playable songs.
- Requests use the API `callback` parameter (JSONP-style script loading), which keeps the static prototype from needing a CORS proxy.
- Requests are cached in `localStorage` for 12 hours to reduce API calls.

Apple's Search API terms matter: previews should be streamed, attributed as provided courtesy of iTunes, and linked back to the iTunes song page. This app follows that direction in the player UI.

Useful starting docs:

- iTunes Search API overview: <https://performance-partners.apple.com/resources/documentation/itunes-store-web-service-search-api/>
- Constructing iTunes searches: <https://developer.apple.com/library/archive/documentation/AudioVideo/Conceptual/iTuneSearchAPI/Searching.html>
- Understanding iTunes search results: <https://developer.apple.com/library/archive/documentation/AudioVideo/Conceptual/iTuneSearchAPI/UnderstandingSearchResults.html>

## Growing the catalog

Add or tune seed rows in `GENRE_SEEDS` in `catalog.js`. Each seed controls the human-readable taxonomy and one or more search terms:

```js
{
  genre: 'Electronic',
  subgenre: 'House',
  style: 'Dancefloor House',
  terms: ['house music', 'french house', 'deep house']
}
```

The app currently uses the first term per seed to stay under Apple's approximate public Search API call limit. The returned iTunes results populate artists, songs, albums, artwork, song links, and preview audio automatically.

## Production considerations

For a real launch, this API-first approach is a prototype path, not a complete licensing strategy. Before shipping publicly, confirm the store terms, add clearer iTunes badge/link treatment if needed, and consider a backend cache so clients do not repeatedly hit the Search API.
