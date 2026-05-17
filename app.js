const POINTS_BY_DEPTH = [100, 250, 500, 800];
const TOTAL_ROUNDS = 5;

const genreTree = [
  {
    name: 'Pop',
    description: 'Polished hooks, bright vocals, and chorus-first production.',
    children: [
      { name: 'Synth Pop', description: 'Glossy pads, drum machines, and neon melodies.', children: [
        { name: 'The Weeknd', description: 'Sleek falsetto and retro-futurist R&B-pop.', children: [{ name: 'Blinding Lights', description: 'Driving 80s synth pulse with an arena hook.' }] },
        { name: 'CHVRCHES', description: 'Shimmering synth lines and soaring indie-pop vocals.', children: [{ name: 'The Mother We Share', description: 'Sparkling arpeggios and punchy electronic drums.' }] }
      ]},
      { name: 'Dance Pop', description: 'Club-ready tempos with huge singalong choruses.', children: [
        { name: 'Dua Lipa', description: 'Disco bass lines and crisp modern pop vocals.', children: [{ name: 'Levitating', description: 'Bouncy bass, handclaps, and space-disco sparkle.' }] },
        { name: 'Lady Gaga', description: 'Theatrical hooks over four-on-the-floor beats.', children: [{ name: 'Bad Romance', description: 'Dramatic synth stabs and maximal pop drama.' }] }
      ]}
    ]
  },
  {
    name: 'Hip-Hop',
    description: 'Rhythmic vocal flow, sampled textures, and beat-led arrangements.',
    children: [
      { name: 'Boom Bap', description: 'Dusty drums, chopped samples, and head-nod swing.', children: [
        { name: 'Nas', description: 'Street-level storytelling over classic sample loops.', children: [{ name: 'N.Y. State of Mind', description: 'Jazz shadows, gritty drums, and dense rhymes.' }] },
        { name: 'A Tribe Called Quest', description: 'Laid-back flows over jazz-inflected grooves.', children: [{ name: 'Electric Relaxation', description: 'Warm bass loop and relaxed conversational flow.' }] }
      ]},
      { name: 'Trap', description: '808 bass, rapid hi-hats, and atmospheric synths.', children: [
        { name: 'Travis Scott', description: 'Auto-tuned melodies with psychedelic trap production.', children: [{ name: 'SICKO MODE', description: 'Beat switches, sub bass, and spacious ad-libs.' }] },
        { name: 'Migos', description: 'Triplet flows over crisp hats and booming 808s.', children: [{ name: 'Bad and Boujee', description: 'Minimal keys, rolling hats, and hypnotic cadence.' }] }
      ]}
    ]
  },
  {
    name: 'Rock',
    description: 'Guitars, live drums, amplified energy, and band dynamics.',
    children: [
      { name: 'Classic Rock', description: 'Riffs, solos, and analog arena-sized drums.', children: [
        { name: 'Led Zeppelin', description: 'Blues-rooted riffs with thunderous drums.', children: [{ name: 'Immigrant Song', description: 'Galloping drive and a piercing vocal chant.' }] },
        { name: 'Queen', description: 'Operatic vocals and theatrical rock arrangements.', children: [{ name: 'Bohemian Rhapsody', description: 'Layered harmonies, piano drama, and guitar fireworks.' }] }
      ]},
      { name: 'Indie Rock', description: 'Jangly guitars, understated vocals, and DIY edge.', children: [
        { name: 'Arctic Monkeys', description: 'Sharp guitar hooks and sly lyrical swagger.', children: [{ name: 'Do I Wanna Know?', description: 'Slow stomping riff and smoky late-night mood.' }] },
        { name: 'The Strokes', description: 'Garage guitars with cool, clipped vocals.', children: [{ name: 'Last Nite', description: 'Raw rhythm guitars and brisk downtown energy.' }] }
      ]}
    ]
  },
  {
    name: 'Electronic',
    description: 'Synthesized sound design, sequenced grooves, and DJ-friendly forms.',
    children: [
      { name: 'House', description: 'Four-on-the-floor kick, piano stabs, and warm bass.', children: [
        { name: 'Daft Punk', description: 'French-touch filters and robotic funk.', children: [{ name: 'One More Time', description: 'Filtered disco loop and euphoric vocoder hook.' }] },
        { name: 'Disclosure', description: 'UK garage bounce with polished house production.', children: [{ name: 'Latch', description: 'Elastic bass, syncopated drums, and soulful vocals.' }] }
      ]},
      { name: 'Drum & Bass', description: 'Fast breakbeats, deep subs, and kinetic bass movement.', children: [
        { name: 'Pendulum', description: 'Rock intensity fused with high-speed breakbeats.', children: [{ name: 'Witchcraft', description: 'Racing drums, heavy bass, and anthemic synths.' }] },
        { name: 'Roni Size', description: 'Jazzwise bass science with crisp rolling breaks.', children: [{ name: 'Brown Paper Bag', description: 'Double-bass motif and skittering breakbeat momentum.' }] }
      ]}
    ]
  },
  {
    name: 'R&B / Soul',
    description: 'Expressive vocals, groove-centered harmony, and emotional phrasing.',
    children: [
      { name: 'Neo Soul', description: 'Warm chords, live-feel drums, and intimate vocals.', children: [
        { name: 'Erykah Badu', description: 'Laid-back phrasing over earthy soul grooves.', children: [{ name: 'On & On', description: 'Mellow keys, pocket drums, and mystic vocal cool.' }] },
        { name: 'D’Angelo', description: 'Loose funk swing and richly layered harmonies.', children: [{ name: 'Untitled (How Does It Feel)', description: 'Slow-burn groove with gospel-soul intensity.' }] }
      ]},
      { name: 'Contemporary R&B', description: 'Silky vocals, spacious beats, and modern low end.', children: [
        { name: 'SZA', description: 'Conversational melodies over hazy alt-R&B textures.', children: [{ name: 'Good Days', description: 'Dreamy guitar, airy harmonies, and gentle pocket.' }] },
        { name: 'Frank Ocean', description: 'Minimal arrangements with vivid melodic storytelling.', children: [{ name: 'Thinkin Bout You', description: 'Falsetto hook floating over sparse synth chords.' }] }
      ]}
    ]
  },
  {
    name: 'Country',
    description: 'Storytelling vocals, twang, acoustic strings, and roots rhythms.',
    children: [
      { name: 'Modern Country', description: 'Radio polish, big choruses, and bright guitars.', children: [
        { name: 'Kacey Musgraves', description: 'Witty writing with smooth country-pop production.', children: [{ name: 'High Horse', description: 'Disco-country bounce with playful lyrical bite.' }] },
        { name: 'Luke Combs', description: 'Rugged vocals and arena-sized country hooks.', children: [{ name: 'Beautiful Crazy', description: 'Tender ballad feel with steady acoustic warmth.' }] }
      ]},
      { name: 'Bluegrass', description: 'Fast acoustic picking, fiddle, banjo, and close harmony.', children: [
        { name: 'Billy Strings', description: 'Virtuosic flatpicking and progressive bluegrass drive.', children: [{ name: 'Dust in a Baggie', description: 'Rapid acoustic runs and restless train energy.' }] },
        { name: 'Alison Krauss', description: 'Pure vocals with elegant fiddle-led arrangements.', children: [{ name: 'When You Say Nothing at All', description: 'Gentle country-bluegrass balladry and clear vocal tone.' }] }
      ]}
    ]
  },
  {
    name: 'Jazz',
    description: 'Improvisation, swing, extended harmony, and instrumental conversation.',
    children: [
      { name: 'Bebop', description: 'Fast lines, complex chords, and agile improvisation.', children: [
        { name: 'Charlie Parker', description: 'Lightning alto sax language and bebop vocabulary.', children: [{ name: 'Ornithology', description: 'Rapid melody over nimble walking bass and ride cymbal.' }] },
        { name: 'Dizzy Gillespie', description: 'Brilliant trumpet runs with Afro-Cuban rhythmic flashes.', children: [{ name: 'A Night in Tunisia', description: 'Exotic vamp, crisp brass, and bebop turns.' }] }
      ]},
      { name: 'Cool Jazz', description: 'Relaxed tempos, airy tones, and subtle ensemble color.', children: [
        { name: 'Miles Davis', description: 'Lyrical trumpet and understated modal atmosphere.', children: [{ name: 'So What', description: 'Iconic bass call and spacious modal solos.' }] },
        { name: 'Dave Brubeck', description: 'Elegant piano with unusual meters and west-coast cool.', children: [{ name: 'Take Five', description: 'Five-beat groove and memorable sax melody.' }] }
      ]}
    ]
  },
  {
    name: 'Latin',
    description: 'Dance rhythms, percussion layers, Spanish-language hooks, and syncopation.',
    children: [
      { name: 'Reggaeton', description: 'Dembow rhythm, low-end bounce, and melodic rap-singing.', children: [
        { name: 'Bad Bunny', description: 'Genre-blending urbano vocals and playful hooks.', children: [{ name: 'Tití Me Preguntó', description: 'Dembow pulse with cheeky melodic turns.' }] },
        { name: 'Daddy Yankee', description: 'Commanding flow over classic reggaeton drums.', children: [{ name: 'Gasolina', description: 'Explosive dembow chant and club-ready energy.' }] }
      ]},
      { name: 'Salsa', description: 'Clave, brass hits, montuno piano, and call-and-response vocals.', children: [
        { name: 'Celia Cruz', description: 'Powerhouse voice and joyful Afro-Cuban swing.', children: [{ name: 'La Vida Es Un Carnaval', description: 'Bright brass, clave, and celebratory chorus.' }] },
        { name: 'Héctor Lavoe', description: 'Streetwise salsa phrasing with Fania-era brass.', children: [{ name: 'El Cantante', description: 'Dramatic salsa arrangement and aching lead vocal.' }] }
      ]}
    ]
  }
];

const clipProfiles = [
  { path: ['Pop', 'Synth Pop', 'The Weeknd', 'Blinding Lights'], tempo: 171, mode: 'minor', hint: 'The pulse is fast, glossy, and soaked in retro synth color.', frequencies: [196, 246.94, 293.66, 369.99] },
  { path: ['Hip-Hop', 'Trap', 'Migos', 'Bad and Boujee'], tempo: 127, mode: 'minor', hint: 'Listen for sparse keys, booming sub bass, and rattling hi-hats.', frequencies: [110, 164.81, 196, 220] },
  { path: ['Rock', 'Indie Rock', 'Arctic Monkeys', 'Do I Wanna Know?'], tempo: 85, mode: 'minor', hint: 'A slow stomping guitar-like riff points toward modern indie rock.', frequencies: [82.41, 98, 110, 146.83] },
  { path: ['Electronic', 'House', 'Daft Punk', 'One More Time'], tempo: 123, mode: 'major', hint: 'A steady club kick and bright filtered chords suggest French-touch house.', frequencies: [130.81, 164.81, 196, 261.63] },
  { path: ['R&B / Soul', 'Neo Soul', 'Erykah Badu', 'On & On'], tempo: 80, mode: 'minor', hint: 'Warm electric-piano color and a laid-back pocket lean neo soul.', frequencies: [146.83, 174.61, 220, 261.63] },
  { path: ['Country', 'Bluegrass', 'Billy Strings', 'Dust in a Baggie'], tempo: 155, mode: 'major', hint: 'Rapid acoustic plucks and bright string timbre point toward bluegrass.', frequencies: [196, 246.94, 293.66, 392] },
  { path: ['Jazz', 'Cool Jazz', 'Dave Brubeck', 'Take Five'], tempo: 174, mode: 'major', hint: 'The off-kilter five-beat lilt and airy lead tone suggest cool jazz.', frequencies: [174.61, 220, 261.63, 329.63] },
  { path: ['Latin', 'Reggaeton', 'Daddy Yankee', 'Gasolina'], tempo: 96, mode: 'minor', hint: 'The dembow-style kick pattern and syncopated percussion are the giveaway.', frequencies: [123.47, 155.56, 185, 246.94] }
];

const state = {
  score: 0,
  round: 1,
  streak: 0,
  currentClip: null,
  selectedPath: [],
  currentOptions: genreTree,
  audioContext: null,
  isGameOver: false
};

const elements = {
  score: document.querySelector('#score'),
  round: document.querySelector('#round'),
  totalRounds: document.querySelector('#total-rounds'),
  streak: document.querySelector('#streak'),
  playClip: document.querySelector('#play-clip'),
  newRound: document.querySelector('#new-round'),
  clipHint: document.querySelector('#clip-hint'),
  selectedPath: document.querySelector('#selected-path'),
  submitGuess: document.querySelector('#submit-guess'),
  resetPath: document.querySelector('#reset-path'),
  depthPoints: document.querySelector('#depth-points'),
  breadcrumb: document.querySelector('#breadcrumb'),
  optionGrid: document.querySelector('#option-grid'),
  resultCard: document.querySelector('.result-card'),
  resultMessage: document.querySelector('#result-message'),
  waveform: document.querySelector('.waveform')
};

elements.totalRounds.textContent = TOTAL_ROUNDS;

elements.waveform.querySelectorAll('span').forEach((bar, index) => {
  bar.style.setProperty('--bar-index', index);
  bar.style.setProperty('--bar-height', 18 + ((index * 19) % 58));
});

function selectRandomClip() {
  const index = Math.floor(Math.random() * clipProfiles.length);
  return clipProfiles[index];
}

function render() {
  elements.score.textContent = state.score;
  elements.round.textContent = state.round;
  elements.streak.textContent = state.streak;
  elements.clipHint.textContent = state.currentClip.hint;
  elements.submitGuess.disabled = state.selectedPath.length === 0;

  elements.selectedPath.innerHTML = '';
  if (state.selectedPath.length === 0) {
    const empty = document.createElement('li');
    empty.textContent = 'No guess yet';
    elements.selectedPath.append(empty);
  } else {
    state.selectedPath.forEach(item => {
      const li = document.createElement('li');
      li.textContent = item;
      elements.selectedPath.append(li);
    });
  }

  elements.breadcrumb.textContent = state.selectedPath.length ? ['All music', ...state.selectedPath].join(' › ') : 'All music';
  const depth = Math.min(state.selectedPath.length, POINTS_BY_DEPTH.length) || 1;
  const labels = ['Genre', 'Subgenre', 'Artist', 'Song'];
  elements.depthPoints.textContent = `${labels[depth - 1]} · ${POINTS_BY_DEPTH[depth - 1]} pts`;

  elements.optionGrid.innerHTML = '';
  state.currentOptions.forEach(option => {
    const button = document.createElement('button');
    button.className = 'option-card';
    button.type = 'button';

    const name = document.createElement('strong');
    name.textContent = option.name;
    const description = document.createElement('span');
    description.textContent = option.description;

    button.append(name, description);
    button.addEventListener('click', () => chooseOption(option));
    elements.optionGrid.append(button);
  });
}

function chooseOption(option) {
  state.selectedPath.push(option.name);
  state.currentOptions = option.children ?? [];

  if (state.currentOptions.length === 0) {
    elements.resultMessage.textContent = 'You reached a song-level guess. Lock it in for maximum points!';
  } else {
    elements.resultMessage.textContent = `Selected ${option.name}. Keep drilling down or lock this guess now.`;
  }
  elements.resultCard.className = 'result-card';
  render();
}

function resetPath() {
  state.selectedPath = [];
  state.currentOptions = genreTree;
  elements.resultCard.className = 'result-card';
  elements.resultMessage.textContent = 'Back at the top. Pick one of the main genres to start a new path.';
  render();
}

function submitGuess() {
  const target = state.currentClip.path;
  const depth = state.selectedPath.length;
  const guess = state.selectedPath.join(' / ');
  const isCorrect = state.selectedPath.every((part, index) => part === target[index]);

  if (isCorrect) {
    const earned = POINTS_BY_DEPTH[depth - 1] + state.streak * 25;
    state.score += earned;
    state.streak += 1;
    elements.resultCard.className = 'result-card correct';
    elements.resultMessage.textContent = `Correct: ${guess}! You earned ${earned} points. Full answer: ${target.join(' / ')}.`;
  } else {
    state.streak = 0;
    elements.resultCard.className = 'result-card wrong';
    elements.resultMessage.textContent = `Not quite. You chose ${guess}, but the answer was ${target.join(' / ')}.`;
  }

  setTimeout(nextRound, 1800);
  render();
}

function nextRound() {
  if (state.round >= TOTAL_ROUNDS) {
    state.isGameOver = true;
    elements.resultCard.className = 'result-card correct';
    elements.resultMessage.textContent = `Game complete! Final score: ${state.score}. Press “New game” to play again.`;
    elements.newRound.textContent = 'New game';
    render();
    return;
  }

  state.round += 1;
  state.currentClip = selectRandomClip();
  state.selectedPath = [];
  state.currentOptions = genreTree;
  render();
}

function playClip() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) {
    elements.resultMessage.textContent = 'This browser does not support Web Audio playback.';
    return;
  }

  if (!state.audioContext) {
    state.audioContext = new AudioContext();
  }

  const context = state.audioContext;
  const now = context.currentTime;
  const secondsPerBeat = 60 / state.currentClip.tempo;
  const masterGain = context.createGain();
  masterGain.gain.setValueAtTime(0.0001, now);
  masterGain.gain.exponentialRampToValueAtTime(0.22, now + 0.05);
  masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 4.2);
  masterGain.connect(context.destination);

  state.currentClip.frequencies.forEach((frequency, index) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = index % 2 === 0 ? 'sawtooth' : 'triangle';
    oscillator.frequency.setValueAtTime(frequency, now);
    gain.gain.setValueAtTime(0.0001, now);

    for (let step = 0; step < 12; step += 1) {
      const start = now + step * secondsPerBeat * 0.5 + index * 0.035;
      gain.gain.exponentialRampToValueAtTime(0.12 / (index + 1), start + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + secondsPerBeat * 0.34);
    }

    oscillator.connect(gain).connect(masterGain);
    oscillator.start(now);
    oscillator.stop(now + 4.3);
  });

  elements.waveform.classList.add('is-playing');
  setTimeout(() => elements.waveform.classList.remove('is-playing'), 4300);
}

elements.playClip.addEventListener('click', playClip);
elements.submitGuess.addEventListener('click', submitGuess);
elements.resetPath.addEventListener('click', resetPath);
elements.newRound.addEventListener('click', () => {
  if (state.isGameOver) {
    state.round = 1;
    state.score = 0;
    state.streak = 0;
    state.isGameOver = false;
    state.currentClip = selectRandomClip();
    state.selectedPath = [];
    state.currentOptions = genreTree;
    elements.newRound.textContent = 'Skip round';
    elements.resultCard.className = 'result-card';
    elements.resultMessage.textContent = 'New game started. Listen closely and make your first pick.';
    render();
    return;
  }

  nextRound();
});

state.currentClip = selectRandomClip();
render();
