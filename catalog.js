export const ITUNES_SEARCH_CONFIG = {
  endpoint: 'https://itunes.apple.com/search',
  country: 'US',
  media: 'music',
  entity: 'song',
  explicit: 'No',
  limitPerSeed: 12,
  cacheKey: 'musicguessr-itunes-catalog-v1',
  cacheHours: 12
};

export const AUDIO_SOURCE_OPTIONS = [
  {
    name: 'iTunes Search API',
    fit: 'Chosen for this prototype',
    notes: 'No user auth is required, song results include artistName, trackName, primaryGenreName, artwork, trackViewUrl, and previewUrl, and previews can be streamed directly in the browser with iTunes attribution.'
  },
  {
    name: 'Apple Music API',
    fit: 'Best long-term Apple route',
    notes: 'Richer catalog search and storefront controls, but it requires developer-token infrastructure that is overkill for a static prototype.'
  },
  {
    name: 'Deezer previews',
    fit: 'Good alternate preview source',
    notes: 'Track payloads can include a preview URL, but API access, CORS behavior, and commercial terms need validation before committing to it.'
  },
  {
    name: 'Jamendo catalog',
    fit: 'Best rights-friendly indie catalog',
    notes: 'Useful if the game can use independent or Creative Commons music instead of recognizable mainstream songs.'
  },
  {
    name: 'Licensed local clips',
    fit: 'Best production control',
    notes: 'Still the most reliable launch option if you can clear rights, because you control availability, loudness, duration, and territories.'
  }
];

export const GENRE_SEEDS = [
  {
    "genre": "Classical / Score",
    "subgenre": "Baroque",
    "style": "Ornate Classical",
    "terms": [
      "baroque classical",
      "vivaldi bach",
      "baroque concerto"
    ]
  },
  {
    "genre": "Classical / Score",
    "subgenre": "Film Score",
    "style": "Cinematic Score",
    "terms": [
      "film score",
      "movie soundtrack",
      "cinematic orchestra"
    ]
  },
  {
    "genre": "Country / Folk",
    "subgenre": "Bluegrass",
    "style": "Acoustic Picking",
    "terms": [
      "bluegrass",
      "newgrass",
      "banjo bluegrass"
    ]
  },
  {
    "genre": "Country / Folk",
    "subgenre": "Modern Country",
    "style": "Country Pop",
    "terms": [
      "modern country",
      "country pop",
      "country radio"
    ]
  },
  {
    "genre": "Electronic",
    "subgenre": "Drum & Bass",
    "style": "Breakbeat Bass",
    "terms": [
      "drum and bass",
      "liquid drum and bass",
      "jungle music"
    ]
  },
  {
    "genre": "Electronic",
    "subgenre": "House",
    "style": "Dancefloor House",
    "terms": [
      "house music",
      "french house",
      "deep house"
    ]
  },
  {
    "genre": "Hip-Hop",
    "subgenre": "Boom Bap",
    "style": "East Coast Rap",
    "terms": [
      "boom bap",
      "east coast hip hop",
      "classic hip hop"
    ]
  },
  {
    "genre": "Hip-Hop",
    "subgenre": "Trap",
    "style": "Modern Trap",
    "terms": [
      "trap rap",
      "atlanta trap",
      "hip hop trap"
    ]
  },
  {
    "genre": "Jazz",
    "subgenre": "Bebop",
    "style": "Fast Jazz Improvisation",
    "terms": [
      "bebop jazz",
      "charlie parker",
      "dizzy gillespie"
    ]
  },
  {
    "genre": "Jazz",
    "subgenre": "Cool Jazz",
    "style": "Modal Cool",
    "terms": [
      "cool jazz",
      "modal jazz",
      "west coast jazz"
    ]
  },
  {
    "genre": "Latin",
    "subgenre": "Reggaeton",
    "style": "Dembow Urbano",
    "terms": [
      "reggaeton",
      "latin trap",
      "urbano latino"
    ]
  },
  {
    "genre": "Latin",
    "subgenre": "Salsa",
    "style": "Clave & Brass",
    "terms": [
      "salsa music",
      "classic salsa",
      "latin salsa"
    ]
  },
  {
    "genre": "Pop",
    "subgenre": "Dance Pop",
    "style": "Club Pop",
    "terms": [
      "dance pop",
      "club pop",
      "pop dance"
    ]
  },
  {
    "genre": "Pop",
    "subgenre": "Synth Pop",
    "style": "Retro Synth Pop",
    "terms": [
      "synth pop",
      "retro pop",
      "electropop"
    ]
  },
  {
    "genre": "R&B / Soul",
    "subgenre": "Contemporary R&B",
    "style": "Alternative R&B",
    "terms": [
      "contemporary r&b",
      "alternative r&b",
      "r&b pop"
    ]
  },
  {
    "genre": "R&B / Soul",
    "subgenre": "Neo Soul",
    "style": "Organic Soul",
    "terms": [
      "neo soul",
      "soul r&b",
      "modern soul"
    ]
  },
  {
    "genre": "Rock",
    "subgenre": "Classic Rock",
    "style": "Arena Rock",
    "terms": [
      "classic rock",
      "arena rock",
      "hard rock"
    ]
  },
  {
    "genre": "Rock",
    "subgenre": "Indie Rock",
    "style": "Garage Indie",
    "terms": [
      "indie rock",
      "garage rock revival",
      "alternative rock"
    ]
  }
];
