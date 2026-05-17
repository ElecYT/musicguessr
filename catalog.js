export const AUDIO_SOURCE_OPTIONS = [
  {
    name: 'Licensed local clips',
    fit: 'Best for production control',
    notes: 'Store 10–30 second licensed excerpts in /audio and point clipUrl at those files. This is the most reliable route for a game because you control availability, length, loudness, and territory rules.'
  },
  {
    name: 'Apple Music previews',
    fit: 'Best mainstream catalog preview source',
    notes: 'Apple Music catalog song resources can expose preview URLs through the Apple Music API, but you need developer tokens and must follow Apple metadata/display terms.'
  },
  {
    name: 'Deezer previews',
    fit: 'Good for quick 30 second web previews',
    notes: 'Deezer track payloads commonly include a preview field. It is useful for prototypes, but confirm current API access, CORS behavior, and game/commercial terms before depending on it.'
  },
  {
    name: 'Jamendo / Creative Commons catalog',
    fit: 'Best for rights-friendly indie discovery',
    notes: 'Jamendo offers searchable independent tracks and audio URLs. It is less ideal for guessing famous songs, but much easier to license for a public prototype.'
  },
  {
    name: 'Spotify preview_url',
    fit: 'Metadata only / risky for playback',
    notes: 'Spotify track objects may expose preview_url, but it is frequently null and Spotify states preview clips cannot be the basis of a standalone service, so this should not be the primary game audio source.'
  }
];

export const tracks = [
  { genre: 'Pop', subgenre: 'Synth Pop', style: 'Retro Synth Pop', artist: 'The Weeknd', title: 'Blinding Lights', hint: 'Fast neon synth pulse, bright snare, and a huge falsetto pop hook.', clipUrl: '' },
  { genre: 'Pop', subgenre: 'Synth Pop', style: 'Indie Synth Pop', artist: 'CHVRCHES', title: 'The Mother We Share', hint: 'Sparkling arpeggios, crisp electronic drums, and soaring indie-pop vocals.', clipUrl: '' },
  { genre: 'Pop', subgenre: 'Dance Pop', style: 'Nu Disco Pop', artist: 'Dua Lipa', title: 'Levitating', hint: 'Bouncy disco bass, handclaps, and a clean club-pop chorus.', clipUrl: '' },
  { genre: 'Pop', subgenre: 'Dance Pop', style: 'Electropop', artist: 'Lady Gaga', title: 'Bad Romance', hint: 'Theatrical synth stabs, four-on-the-floor drums, and maximal pop drama.', clipUrl: '' },
  { genre: 'Pop', subgenre: 'Bedroom Pop', style: 'Lo-Fi Pop', artist: 'Clairo', title: 'Bags', hint: 'Intimate vocals, soft guitar, and understated bedroom-pop texture.', clipUrl: '' },
  { genre: 'Pop', subgenre: 'Bedroom Pop', style: 'Alt Pop', artist: 'Billie Eilish', title: 'bad guy', hint: 'Minimal bass thump, whispered vocals, and a dry mischievous groove.', clipUrl: '' },

  { genre: 'Hip-Hop', subgenre: 'Boom Bap', style: 'East Coast Boom Bap', artist: 'Nas', title: 'N.Y. State of Mind', hint: 'Dusty jazz loop, head-nod drums, and dense street storytelling.', clipUrl: '' },
  { genre: 'Hip-Hop', subgenre: 'Boom Bap', style: 'Jazz Rap', artist: 'A Tribe Called Quest', title: 'Electric Relaxation', hint: 'Warm bass loop, relaxed flow, and jazz-inflected sample work.', clipUrl: '' },
  { genre: 'Hip-Hop', subgenre: 'Trap', style: 'Psychedelic Trap', artist: 'Travis Scott', title: 'SICKO MODE', hint: 'Beat switches, spacious ad-libs, heavy 808s, and warped atmosphere.', clipUrl: '' },
  { genre: 'Hip-Hop', subgenre: 'Trap', style: 'Atlanta Trap', artist: 'Migos', title: 'Bad and Boujee', hint: 'Minimal keys, rolling hi-hats, triplet flow, and booming sub bass.', clipUrl: '' },
  { genre: 'Hip-Hop', subgenre: 'Alternative Hip-Hop', style: 'Abstract Hip-Hop', artist: 'Kendrick Lamar', title: 'Alright', hint: 'Jazz harmony, urgent drums, shouted hook, and politically charged flow.', clipUrl: '' },
  { genre: 'Hip-Hop', subgenre: 'Alternative Hip-Hop', style: 'Experimental Rap', artist: 'Tyler, The Creator', title: 'EARFQUAKE', hint: 'Woozy synth chords, pitched vocals, and off-kilter melodic rap.', clipUrl: '' },

  { genre: 'Rock', subgenre: 'Classic Rock', style: 'Hard Rock', artist: 'Led Zeppelin', title: 'Immigrant Song', hint: 'Galloping drive, thunderous drums, and a piercing vocal chant.', clipUrl: '' },
  { genre: 'Rock', subgenre: 'Classic Rock', style: 'Art Rock', artist: 'Queen', title: 'Bohemian Rhapsody', hint: 'Piano drama, layered harmonies, operatic sections, and guitar fireworks.', clipUrl: '' },
  { genre: 'Rock', subgenre: 'Indie Rock', style: 'Garage Revival', artist: 'The Strokes', title: 'Last Nite', hint: 'Raw rhythm guitars, clipped vocals, and brisk downtown energy.', clipUrl: '' },
  { genre: 'Rock', subgenre: 'Indie Rock', style: 'Bluesy Indie Rock', artist: 'Arctic Monkeys', title: 'Do I Wanna Know?', hint: 'Slow stomping guitar riff, smoky vocal, and late-night tension.', clipUrl: '' },
  { genre: 'Rock', subgenre: 'Alternative Rock', style: 'Grunge', artist: 'Nirvana', title: 'Smells Like Teen Spirit', hint: 'Quiet-loud guitar dynamics, distorted power chords, and explosive chorus.', clipUrl: '' },
  { genre: 'Rock', subgenre: 'Alternative Rock', style: 'Britpop', artist: 'Oasis', title: 'Wonderwall', hint: 'Acoustic strum pattern, nasal vocal tone, and stadium singalong feel.', clipUrl: '' },

  { genre: 'Electronic', subgenre: 'House', style: 'French House', artist: 'Daft Punk', title: 'One More Time', hint: 'Filtered disco loop, four-on-the-floor kick, and euphoric vocoder hook.', clipUrl: '' },
  { genre: 'Electronic', subgenre: 'House', style: 'UK Garage House', artist: 'Disclosure', title: 'Latch', hint: 'Elastic bass line, syncopated drums, and polished soulful vocal chops.', clipUrl: '' },
  { genre: 'Electronic', subgenre: 'Drum & Bass', style: 'Liquid Drum & Bass', artist: 'Roni Size', title: 'Brown Paper Bag', hint: 'Double-bass motif, skittering breaks, and rolling low-end momentum.', clipUrl: '' },
  { genre: 'Electronic', subgenre: 'Drum & Bass', style: 'Rock-Infused DnB', artist: 'Pendulum', title: 'Witchcraft', hint: 'High-speed breakbeats, heavy bass, and anthemic synth-rock energy.', clipUrl: '' },
  { genre: 'Electronic', subgenre: 'Ambient', style: 'Ambient Techno', artist: 'Aphex Twin', title: 'Xtal', hint: 'Dreamy pads, soft breakbeats, and weightless early ambient-techno mood.', clipUrl: '' },
  { genre: 'Electronic', subgenre: 'Ambient', style: 'Drone Ambient', artist: 'Brian Eno', title: 'An Ending (Ascent)', hint: 'Slow evolving synth clouds, almost no beat, and cinematic stillness.', clipUrl: '' },

  { genre: 'R&B / Soul', subgenre: 'Neo Soul', style: 'Organic Neo Soul', artist: 'Erykah Badu', title: 'On & On', hint: 'Mellow keys, pocket drums, mystic lyrics, and laid-back vocal cool.', clipUrl: '' },
  { genre: 'R&B / Soul', subgenre: 'Neo Soul', style: 'Funk-Soul', artist: 'D’Angelo', title: 'Untitled (How Does It Feel)', hint: 'Loose funk swing, gospel harmony, and slow-burn soul intensity.', clipUrl: '' },
  { genre: 'R&B / Soul', subgenre: 'Contemporary R&B', style: 'Alternative R&B', artist: 'SZA', title: 'Good Days', hint: 'Dreamy guitar, airy harmonies, conversational melody, and gentle pocket.', clipUrl: '' },
  { genre: 'R&B / Soul', subgenre: 'Contemporary R&B', style: 'Minimal R&B', artist: 'Frank Ocean', title: 'Thinkin Bout You', hint: 'Sparse synth chords, falsetto hook, and vivid emotional storytelling.', clipUrl: '' },
  { genre: 'R&B / Soul', subgenre: 'Funk', style: 'Minneapolis Funk', artist: 'Prince', title: 'Kiss', hint: 'Dry guitar chops, falsetto swagger, and stripped funk rhythm.', clipUrl: '' },
  { genre: 'R&B / Soul', subgenre: 'Funk', style: 'P-Funk', artist: 'Parliament', title: 'Give Up the Funk', hint: 'Group chants, rubbery bass, and cosmic funk party atmosphere.', clipUrl: '' },

  { genre: 'Country / Folk', subgenre: 'Modern Country', style: 'Country Pop', artist: 'Kacey Musgraves', title: 'High Horse', hint: 'Disco-country bounce, witty lyrics, and glossy country-pop production.', clipUrl: '' },
  { genre: 'Country / Folk', subgenre: 'Modern Country', style: 'Arena Country', artist: 'Luke Combs', title: 'Beautiful Crazy', hint: 'Rugged vocal tone, tender ballad pacing, and warm acoustic support.', clipUrl: '' },
  { genre: 'Country / Folk', subgenre: 'Bluegrass', style: 'Progressive Bluegrass', artist: 'Billy Strings', title: 'Dust in a Baggie', hint: 'Rapid acoustic flatpicking, restless train feel, and bright string timbre.', clipUrl: '' },
  { genre: 'Country / Folk', subgenre: 'Bluegrass', style: 'Traditional Bluegrass', artist: 'Alison Krauss', title: 'When You Say Nothing at All', hint: 'Pure lead vocal, gentle fiddle color, and elegant acoustic balladry.', clipUrl: '' },
  { genre: 'Country / Folk', subgenre: 'Folk', style: 'Singer-Songwriter Folk', artist: 'Bob Dylan', title: 'Blowin’ in the Wind', hint: 'Plainspoken acoustic strum, harmonica color, and protest-song simplicity.', clipUrl: '' },
  { genre: 'Country / Folk', subgenre: 'Folk', style: 'Indie Folk', artist: 'Bon Iver', title: 'Skinny Love', hint: 'Fragile falsetto, resonant acoustic guitar, and raw room ambience.', clipUrl: '' },

  { genre: 'Jazz', subgenre: 'Bebop', style: 'Alto Sax Bebop', artist: 'Charlie Parker', title: 'Ornithology', hint: 'Rapid horn melody, nimble walking bass, and agile bebop phrasing.', clipUrl: '' },
  { genre: 'Jazz', subgenre: 'Bebop', style: 'Afro-Cuban Bebop', artist: 'Dizzy Gillespie', title: 'A Night in Tunisia', hint: 'Exotic vamp, crisp trumpet runs, and Afro-Cuban rhythmic flashes.', clipUrl: '' },
  { genre: 'Jazz', subgenre: 'Cool Jazz', style: 'Modal Jazz', artist: 'Miles Davis', title: 'So What', hint: 'Iconic bass call, spacious trumpet tone, and relaxed modal solos.', clipUrl: '' },
  { genre: 'Jazz', subgenre: 'Cool Jazz', style: 'Odd-Meter Jazz', artist: 'Dave Brubeck', title: 'Take Five', hint: 'Five-beat groove, airy sax melody, and west-coast cool restraint.', clipUrl: '' },
  { genre: 'Jazz', subgenre: 'Fusion', style: 'Jazz Funk Fusion', artist: 'Herbie Hancock', title: 'Chameleon', hint: 'Clavinet-like synth bass, funk pocket, and extended electric jazz vamp.', clipUrl: '' },
  { genre: 'Jazz', subgenre: 'Fusion', style: 'Jazz Rock Fusion', artist: 'Weather Report', title: 'Birdland', hint: 'Electric ensemble colors, bright hook, and virtuosic fusion groove.', clipUrl: '' },

  { genre: 'Latin', subgenre: 'Reggaeton', style: 'Classic Reggaeton', artist: 'Daddy Yankee', title: 'Gasolina', hint: 'Explosive dembow rhythm, chant hook, and club-ready urbano energy.', clipUrl: '' },
  { genre: 'Latin', subgenre: 'Reggaeton', style: 'Latin Trap Pop', artist: 'Bad Bunny', title: 'Tití Me Preguntó', hint: 'Dembow bounce, cheeky melodic turns, and modern urbano production.', clipUrl: '' },
  { genre: 'Latin', subgenre: 'Salsa', style: 'Fania Salsa', artist: 'Héctor Lavoe', title: 'El Cantante', hint: 'Dramatic salsa arrangement, brass hits, and aching lead vocal.', clipUrl: '' },
  { genre: 'Latin', subgenre: 'Salsa', style: 'Salsa Pop', artist: 'Celia Cruz', title: 'La Vida Es Un Carnaval', hint: 'Bright brass, clave feel, and celebratory call-and-response chorus.', clipUrl: '' },
  { genre: 'Latin', subgenre: 'Bossa Nova', style: 'Brazilian Bossa Nova', artist: 'João Gilberto', title: 'Chega de Saudade', hint: 'Gentle nylon guitar syncopation, soft vocal delivery, and breezy harmony.', clipUrl: '' },
  { genre: 'Latin', subgenre: 'Bossa Nova', style: 'Jazz Bossa Nova', artist: 'Stan Getz & João Gilberto', title: 'The Girl from Ipanema', hint: 'Cool saxophone, relaxed bossa groove, and understated vocal duet.', clipUrl: '' },

  { genre: 'Metal / Punk', subgenre: 'Heavy Metal', style: 'Traditional Heavy Metal', artist: 'Black Sabbath', title: 'Paranoid', hint: 'Chugging guitar riff, dark tone, and compact early-metal urgency.', clipUrl: '' },
  { genre: 'Metal / Punk', subgenre: 'Heavy Metal', style: 'Thrash Metal', artist: 'Metallica', title: 'Master of Puppets', hint: 'Fast palm-muted riffs, aggressive drums, and long sectional metal structure.', clipUrl: '' },
  { genre: 'Metal / Punk', subgenre: 'Punk Rock', style: 'Classic Punk', artist: 'Ramones', title: 'Blitzkrieg Bop', hint: 'Three-chord sprint, gang vocal chant, and stripped-down punk energy.', clipUrl: '' },
  { genre: 'Metal / Punk', subgenre: 'Punk Rock', style: 'Pop Punk', artist: 'Green Day', title: 'Basket Case', hint: 'Fast downstroke guitars, anxious melody, and polished punk-pop chorus.', clipUrl: '' },
  { genre: 'Metal / Punk', subgenre: 'Emo', style: 'Midwest Emo', artist: 'American Football', title: 'Never Meant', hint: 'Clean interlocking guitars, odd meter feel, and wistful vocal delivery.', clipUrl: '' },
  { genre: 'Metal / Punk', subgenre: 'Emo', style: 'Emo Pop', artist: 'Paramore', title: 'Misery Business', hint: 'Punchy guitars, huge vocal hook, and high-energy emo-pop bite.', clipUrl: '' },

  { genre: 'Classical / Score', subgenre: 'Baroque', style: 'Concerto', artist: 'Antonio Vivaldi', title: 'Spring from The Four Seasons', hint: 'Bright strings, ritornello form, and ornate Baroque violin lines.', clipUrl: '' },
  { genre: 'Classical / Score', subgenre: 'Baroque', style: 'Keyboard Baroque', artist: 'J.S. Bach', title: 'Toccata and Fugue in D minor', hint: 'Dramatic organ opening, contrapuntal motion, and cathedral-sized resonance.', clipUrl: '' },
  { genre: 'Classical / Score', subgenre: 'Romantic', style: 'Symphonic Romantic', artist: 'Pyotr Ilyich Tchaikovsky', title: '1812 Overture', hint: 'Grand orchestral swells, martial themes, and bombastic finale energy.', clipUrl: '' },
  { genre: 'Classical / Score', subgenre: 'Romantic', style: 'Piano Romantic', artist: 'Frédéric Chopin', title: 'Nocturne Op. 9 No. 2', hint: 'Lyrical piano melody, rubato phrasing, and intimate Romantic harmony.', clipUrl: '' },
  { genre: 'Classical / Score', subgenre: 'Film Score', style: 'Adventure Score', artist: 'John Williams', title: 'Main Title from Star Wars', hint: 'Heroic brass fanfare, sweeping strings, and cinematic adventure scale.', clipUrl: '' },
  { genre: 'Classical / Score', subgenre: 'Film Score', style: 'Epic Minimal Score', artist: 'Hans Zimmer', title: 'Time', hint: 'Repeating piano figure, slow build, and massive cinematic crescendo.', clipUrl: '' }
];
