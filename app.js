import { AUDIO_SOURCE_OPTIONS, GENRE_SEEDS, ITUNES_SEARCH_CONFIG } from './catalog.js';

const LEVELS = ['genre', 'subgenre', 'style', 'artist', 'title'];
const LEVEL_LABELS = ['Genre', 'Subgenre', 'Style', 'Artist', 'Song'];
const POINTS_BY_DEPTH = [100, 225, 400, 650, 900];
const TOTAL_ROUNDS = 5;
const SEARCH_RESULT_LIMIT = 18;
const LOCAL_SEEDS_KEY = 'musicguessr-custom-genre-seeds-v1';
const CATALOG_API_URL = '/api/seeds';

const state = {
  score: 0,
  round: 1,
  streak: 0,
  seeds: [],
  tracks: [],
  catalogTree: [],
  currentClip: null,
  selectedPath: [],
  currentOptions: [],
  isGameOver: false,
  isLoading: true,
  searchQuery: ''
};

const elements = {
  score: document.querySelector('#score'),
  round: document.querySelector('#round'),
  totalRounds: document.querySelector('#total-rounds'),
  streak: document.querySelector('#streak'),
  playClip: document.querySelector('#play-clip'),
  newRound: document.querySelector('#new-round'),
  clipTitle: document.querySelector('#clip-title'),
  clipHint: document.querySelector('#clip-hint'),
  clipAudio: document.querySelector('#clip-audio'),
  audioSourceStatus: document.querySelector('#audio-source-status'),
  selectedPath: document.querySelector('#selected-path'),
  submitGuess: document.querySelector('#submit-guess'),
  resetPath: document.querySelector('#reset-path'),
  searchInput: document.querySelector('#catalog-search'),
  catalogCount: document.querySelector('#catalog-count'),
  depthPoints: document.querySelector('#depth-points'),
  breadcrumb: document.querySelector('#breadcrumb'),
  optionGrid: document.querySelector('#option-grid'),
  resultCard: document.querySelector('.result-card'),
  resultMessage: document.querySelector('#result-message'),
  waveform: document.querySelector('.waveform'),
  audioOptions: document.querySelector('#audio-options'),
  seedForm: document.querySelector('#seed-form'),
  genreInput: document.querySelector('#seed-genre'),
  subgenreInput: document.querySelector('#seed-subgenre'),
  styleInput: document.querySelector('#seed-style'),
  termsInput: document.querySelector('#seed-terms'),
  refreshLibrary: document.querySelector('#refresh-library'),
  exportCatalog: document.querySelector('#export-catalog'),
  seedStatus: document.querySelector('#seed-status'),
  seedList: document.querySelector('#seed-list'),
  genreOptions: document.querySelector('#genre-options')
};

elements.totalRounds.textContent = TOTAL_ROUNDS;
renderAudioOptions();
setInteractiveState(false);
elements.waveform.querySelectorAll('span').forEach((bar, index) => {
  bar.style.setProperty('--bar-index', index);
  bar.style.setProperty('--bar-height', 18 + ((index * 19) % 58));
});

function renderAudioOptions() {
  elements.audioOptions.innerHTML = '';
  AUDIO_SOURCE_OPTIONS.forEach(option => {
    const card = document.createElement('div');
    card.className = 'audio-option';

    const name = document.createElement('strong');
    name.textContent = option.name;
    const fit = document.createElement('span');
    fit.textContent = option.fit;
    const notes = document.createElement('p');
    notes.textContent = option.notes;

    card.append(name, fit, notes);
    elements.audioOptions.append(card);
  });
}

async function initializeApp() {
  state.seeds = await loadEditableSeeds();
  renderSeedEditor();
  await loadCatalog({ forceRefresh: false });
}

async function loadEditableSeeds() {
  const localSeeds = readLocalSeeds();

  try {
    const response = await fetch(CATALOG_API_URL, { headers: { Accept: 'application/json' } });
    if (response.ok) {
      const payload = await response.json();
      if (Array.isArray(payload.seeds) && payload.seeds.length > 0) {
        localStorage.setItem(LOCAL_SEEDS_KEY, JSON.stringify(payload.seeds));
        return payload.seeds;
      }
    }
  } catch {
    // Static hosting does not expose the optional save API; localStorage/export still work.
  }

  return localSeeds ?? structuredClone(GENRE_SEEDS);
}

function readLocalSeeds() {
  const raw = localStorage.getItem(LOCAL_SEEDS_KEY);
  if (!raw) {
    return null;
  }

  try {
    const seeds = JSON.parse(raw);
    return Array.isArray(seeds) && seeds.length > 0 ? seeds : null;
  } catch {
    localStorage.removeItem(LOCAL_SEEDS_KEY);
    return null;
  }
}

async function loadCatalog({ forceRefresh }) {
  state.isLoading = true;
  setInteractiveState(false);
  elements.resultMessage.textContent = 'Loading artists, songs, artwork, and preview audio from the iTunes Search API…';
  elements.catalogCount.textContent = 'Fetching preview catalog…';

  if (forceRefresh) {
    localStorage.removeItem(ITUNES_SEARCH_CONFIG.cacheKey);
  }

  try {
    const cached = forceRefresh ? null : readCachedCatalog();
    state.tracks = cached ?? await fetchItunesCatalog();
    state.catalogTree = buildTree(state.tracks);
    state.currentOptions = state.catalogTree;
    state.currentClip = selectRandomClip();
    state.selectedPath = [];
    state.searchQuery = '';
    elements.searchInput.value = '';
    state.isLoading = false;
    setInteractiveState(true);
    elements.resultCard.className = 'result-card correct';
    elements.resultMessage.textContent = `${state.tracks.length} playable previews loaded from iTunes. Search or drill down to guess.`;
    render();
  } catch (error) {
    state.isLoading = false;
    setInteractiveState(false);
    elements.resultCard.className = 'result-card wrong';
    elements.resultMessage.textContent = `Could not load the iTunes preview catalog: ${error.message}`;
    elements.catalogCount.textContent = 'Catalog unavailable. Check your network connection and try again.';
  }
}

function readCachedCatalog() {
  const raw = localStorage.getItem(ITUNES_SEARCH_CONFIG.cacheKey);
  if (!raw) {
    return null;
  }

  try {
    const cached = JSON.parse(raw);
    const seedSignature = buildSeedSignature(state.seeds);
    const ageMs = Date.now() - cached.createdAt;
    const maxAgeMs = ITUNES_SEARCH_CONFIG.cacheHours * 60 * 60 * 1000;
    const isFresh = ageMs < maxAgeMs && cached.seedSignature === seedSignature;
    return isFresh && cached.tracks?.length ? cached.tracks : null;
  } catch {
    localStorage.removeItem(ITUNES_SEARCH_CONFIG.cacheKey);
    return null;
  }
}

async function fetchItunesCatalog() {
  const requests = state.seeds.map(seed => fetchSeed(seed, seed.terms[0]));
  const settled = await Promise.allSettled(requests);
  const tracks = settled
    .filter(result => result.status === 'fulfilled')
    .flatMap(result => result.value);
  const uniqueTracks = dedupeTracks(tracks);

  if (uniqueTracks.length === 0) {
    throw new Error('No playable previewUrl results were returned.');
  }

  localStorage.setItem(ITUNES_SEARCH_CONFIG.cacheKey, JSON.stringify({
    createdAt: Date.now(),
    seedSignature: buildSeedSignature(state.seeds),
    tracks: uniqueTracks
  }));

  return uniqueTracks;
}

async function fetchSeed(seed, term) {
  const params = new URLSearchParams({
    term,
    country: ITUNES_SEARCH_CONFIG.country,
    media: ITUNES_SEARCH_CONFIG.media,
    entity: ITUNES_SEARCH_CONFIG.entity,
    explicit: ITUNES_SEARCH_CONFIG.explicit,
    limit: ITUNES_SEARCH_CONFIG.limitPerSeed
  });
  const payload = await requestItunesJsonp(params, term);
  return payload.results
    .filter(result => result.wrapperType === 'track' && result.kind === 'song' && result.previewUrl)
    .map(result => ({
      id: String(result.trackId),
      genre: seed.genre,
      subgenre: seed.subgenre,
      style: seed.style,
      artist: result.artistName,
      title: result.trackName,
      album: result.collectionName,
      artworkUrl: result.artworkUrl100?.replace('100x100bb', '300x300bb') ?? result.artworkUrl100,
      clipUrl: result.previewUrl,
      trackViewUrl: result.trackViewUrl,
      sourceGenre: result.primaryGenreName,
      hint: buildHint(seed, result)
    }));
}

function requestItunesJsonp(params, term) {
  return new Promise((resolve, reject) => {
    const callbackName = `musicguessrItunes${Date.now()}${Math.random().toString(36).slice(2)}`;
    const script = document.createElement('script');
    const timeout = window.setTimeout(() => {
      cleanup();
      reject(new Error(`iTunes request timed out for ${term}`));
    }, 10000);

    function cleanup() {
      window.clearTimeout(timeout);
      delete window[callbackName];
      script.remove();
    }

    window[callbackName] = payload => {
      cleanup();
      resolve(payload);
    };

    params.set('callback', callbackName);
    script.src = `${ITUNES_SEARCH_CONFIG.endpoint}?${params}`;
    script.onerror = () => {
      cleanup();
      reject(new Error(`iTunes request failed for ${term}`));
    };
    document.head.append(script);
  });
}

function buildHint(seed, result) {
  const sourceGenre = result.primaryGenreName ? ` Apple classifies it as ${result.primaryGenreName}.` : '';
  return `This preview was discovered from the ${seed.style} seed under ${seed.subgenre}.${sourceGenre}`;
}

function dedupeTracks(rows) {
  const seen = new Set();
  return rows.filter(track => {
    const key = track.id || `${track.artist}-${track.title}`.toLowerCase();
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  }).sort((a, b) => a.genre.localeCompare(b.genre) || a.artist.localeCompare(b.artist) || a.title.localeCompare(b.title));
}

function buildTree(rows, depth = 0, path = []) {
  if (depth >= LEVELS.length) {
    return [];
  }

  const key = LEVELS[depth];
  const groups = new Map();

  rows.forEach(track => {
    const name = track[key];
    if (!groups.has(name)) {
      groups.set(name, []);
    }
    groups.get(name).push(track);
  });

  return [...groups.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([name, group]) => {
      const nextPath = [...path, name];
      const children = buildTree(group, depth + 1, nextPath);
      return {
        name,
        path: nextPath,
        level: depth,
        tracks: group,
        children,
        description: describeNode(name, depth, group)
      };
    });
}

function describeNode(name, depth, group) {
  const trackCount = group.length;
  const plural = trackCount === 1 ? 'preview' : 'previews';

  if (depth === LEVELS.length - 1) {
    return group[0].album ? `${group[0].artist} · ${group[0].album}` : group[0].hint;
  }

  const nextKey = LEVELS[depth + 1];
  const nextCount = new Set(group.map(track => track[nextKey])).size;
  return `${trackCount} ${plural} · ${nextCount} ${LEVEL_LABELS[depth + 1].toLowerCase()}${nextCount === 1 ? '' : 's'} under ${name}.`;
}

function selectRandomClip() {
  const index = Math.floor(Math.random() * state.tracks.length);
  return state.tracks[index];
}

function getCurrentOptions(path) {
  let options = state.catalogTree;
  for (const name of path) {
    const node = options.find(option => option.name === name);
    options = node?.children ?? [];
  }
  return options;
}

function setInteractiveState(isReady) {
  elements.playClip.disabled = !isReady;
  elements.newRound.disabled = !isReady;
  elements.resetPath.disabled = !isReady;
  elements.searchInput.disabled = !isReady;
  elements.submitGuess.disabled = true;
  elements.refreshLibrary.disabled = state.seeds.length === 0;
}

function render() {
  if (state.isLoading || !state.currentClip) {
    return;
  }

  elements.score.textContent = state.score;
  elements.round.textContent = state.round;
  elements.streak.textContent = state.streak;
  elements.clipTitle.textContent = 'Mystery iTunes preview';
  elements.clipHint.textContent = state.currentClip.hint;
  elements.submitGuess.disabled = state.selectedPath.length === 0 || state.isGameOver;
  updateAudioPlayer();
  renderSelectedPath();
  renderOptions();
}

function updateAudioPlayer() {
  elements.playClip.disabled = state.isGameOver;
  elements.clipAudio.src = state.currentClip.clipUrl;
  elements.clipAudio.hidden = false;
  elements.audioSourceStatus.innerHTML = '';

  const attribution = document.createElement('span');
  attribution.textContent = 'Preview provided courtesy of iTunes.';
  const link = document.createElement('a');
  link.href = state.currentClip.trackViewUrl;
  link.target = '_blank';
  link.rel = 'noreferrer';
  link.textContent = 'Open song in iTunes';
  elements.audioSourceStatus.append(attribution, ' ', link);
}

function renderSelectedPath() {
  elements.selectedPath.innerHTML = '';
  const path = state.selectedPath.length ? state.selectedPath : ['No guess yet'];
  path.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    elements.selectedPath.append(li);
  });
}

function renderOptions() {
  const depth = Math.min(state.selectedPath.length, POINTS_BY_DEPTH.length) || 1;
  elements.breadcrumb.textContent = state.selectedPath.length ? ['All music', ...state.selectedPath].join(' › ') : 'All music';
  elements.depthPoints.textContent = `${LEVEL_LABELS[depth - 1]} · ${POINTS_BY_DEPTH[depth - 1]} pts`;
  elements.optionGrid.innerHTML = '';

  const query = state.searchQuery.trim().toLowerCase();
  if (query) {
    const results = searchCatalog(query);
    elements.catalogCount.textContent = `${results.length} matching song${results.length === 1 ? '' : 's'}${results.length > SEARCH_RESULT_LIMIT ? ` · showing first ${SEARCH_RESULT_LIMIT}` : ''}`;
    results.slice(0, SEARCH_RESULT_LIMIT).forEach(result => {
      elements.optionGrid.append(createOptionCard({
        name: result.title,
        description: `${result.artist} · ${result.path.join(' › ')}`,
        path: result.path,
        tracks: [result],
        children: []
      }));
    });
    return;
  }

  const options = state.currentOptions;
  elements.catalogCount.textContent = `${options.length} option${options.length === 1 ? '' : 's'} at this level · ${state.tracks.length} playable previews loaded`;
  options.forEach(option => elements.optionGrid.append(createOptionCard(option)));
}

function createOptionCard(option) {
  const button = document.createElement('button');
  button.className = 'option-card';
  button.type = 'button';

  const name = document.createElement('strong');
  name.textContent = option.name;
  const description = document.createElement('span');
  description.textContent = option.description;
  const meta = document.createElement('small');
  const levelLabel = LEVEL_LABELS[Math.max(option.path.length - 1, 0)];
  meta.textContent = `${levelLabel} guess · ${POINTS_BY_DEPTH[option.path.length - 1]} pts`;

  button.append(name, description, meta);
  button.addEventListener('click', () => choosePath(option.path));
  return button;
}

function searchCatalog(query) {
  return state.tracks.filter(track => {
    const haystack = [...LEVELS.map(level => track[level]), track.album, track.sourceGenre].join(' ').toLowerCase();
    return haystack.includes(query);
  }).map(track => ({
    ...track,
    path: LEVELS.map(level => track[level]),
    description: track.hint
  }));
}

function choosePath(path) {
  state.selectedPath = path;
  state.currentOptions = getCurrentOptions(path);
  state.searchQuery = '';
  elements.searchInput.value = '';

  if (state.currentOptions.length === 0) {
    elements.resultMessage.textContent = 'You reached a song-level guess. Lock it in for maximum points!';
  } else {
    elements.resultMessage.textContent = `Selected ${path.at(-1)}. Keep drilling down or lock this guess now.`;
  }
  elements.resultCard.className = 'result-card';
  render();
}

function resetPath() {
  state.selectedPath = [];
  state.currentOptions = state.catalogTree;
  state.searchQuery = '';
  elements.searchInput.value = '';
  elements.resultCard.className = 'result-card';
  elements.resultMessage.textContent = 'Back at the top. Browse the main genres or search the iTunes-powered catalog.';
  render();
}

function submitGuess() {
  const target = LEVELS.map(level => state.currentClip[level]);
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
  elements.clipAudio.pause();
  elements.waveform.classList.remove('is-playing');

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
  state.currentOptions = state.catalogTree;
  render();
}

function playClip() {
  elements.clipAudio.currentTime = 0;
  elements.clipAudio.play();
  elements.waveform.classList.add('is-playing');
}

function renderSeedEditor() {
  const genres = [...new Set(state.seeds.map(seed => seed.genre))].sort();
  elements.genreOptions.innerHTML = '';
  genres.forEach(genre => {
    const option = document.createElement('option');
    option.value = genre;
    elements.genreOptions.append(option);
  });

  elements.seedList.innerHTML = '';
  state.seeds.forEach(seed => {
    const item = document.createElement('li');
    const title = document.createElement('strong');
    title.textContent = `${seed.genre} › ${seed.subgenre}`;
    const details = document.createElement('span');
    details.textContent = `${seed.style} · ${seed.terms.join(', ')}`;
    item.append(title, details);
    elements.seedList.append(item);
  });

  elements.seedStatus.textContent = `${state.seeds.length} seed${state.seeds.length === 1 ? '' : 's'} ready. Run the dev server to save directly to catalog.js; otherwise export the updated file.`;
}

async function saveSeed(event) {
  event.preventDefault();
  const seed = buildSeedFromForm();
  if (!seed) {
    elements.seedStatus.textContent = 'Please fill in a genre, subgenre, style, and at least one search term.';
    return;
  }

  const nextSeeds = upsertSeed(state.seeds, seed);
  elements.seedStatus.textContent = 'Saving subgenre and refreshing the iTunes preview library…';

  try {
    const response = await fetch(CATALOG_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ seeds: nextSeeds })
    });

    if (!response.ok) {
      throw new Error('Save API unavailable');
    }

    const payload = await response.json();
    state.seeds = payload.seeds;
    localStorage.setItem(LOCAL_SEEDS_KEY, JSON.stringify(state.seeds));
    elements.seedStatus.textContent = 'Saved to catalog.js. Refreshing library…';
  } catch {
    state.seeds = nextSeeds;
    localStorage.setItem(LOCAL_SEEDS_KEY, JSON.stringify(state.seeds));
    elements.seedStatus.textContent = 'Saved in this browser. Use “Export catalog.js” or run node server.mjs to write the file directly.';
  }

  elements.seedForm.reset();
  renderSeedEditor();
  await loadCatalog({ forceRefresh: true });
}

function buildSeedFromForm() {
  const genre = elements.genreInput.value.trim();
  const subgenre = elements.subgenreInput.value.trim();
  const style = elements.styleInput.value.trim();
  const terms = elements.termsInput.value
    .split(',')
    .map(term => term.trim())
    .filter(Boolean);

  if (!genre || !subgenre || !style || terms.length === 0) {
    return null;
  }

  return { genre, subgenre, style, terms };
}

function upsertSeed(seeds, seed) {
  const existingIndex = seeds.findIndex(item => item.genre === seed.genre && item.subgenre === seed.subgenre && item.style === seed.style);
  if (existingIndex === -1) {
    return [...seeds, seed].sort(sortSeeds);
  }

  const nextSeeds = [...seeds];
  nextSeeds[existingIndex] = seed;
  return nextSeeds.sort(sortSeeds);
}

function sortSeeds(a, b) {
  return a.genre.localeCompare(b.genre) || a.subgenre.localeCompare(b.subgenre) || a.style.localeCompare(b.style);
}

function buildSeedSignature(seeds) {
  return JSON.stringify(seeds.map(seed => ({
    genre: seed.genre,
    subgenre: seed.subgenre,
    style: seed.style,
    terms: seed.terms
  })));
}

function exportCatalogFile() {
  const file = `export const ITUNES_SEARCH_CONFIG = ${JSON.stringify(ITUNES_SEARCH_CONFIG, null, 2)};\n\nexport const AUDIO_SOURCE_OPTIONS = ${JSON.stringify(AUDIO_SOURCE_OPTIONS, null, 2)};\n\nexport const GENRE_SEEDS = ${JSON.stringify(state.seeds, null, 2)};\n`;
  const blob = new Blob([file], { type: 'text/javascript' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'catalog.js';
  link.click();
  URL.revokeObjectURL(url);
  elements.seedStatus.textContent = 'Downloaded catalog.js. Replace the repo file with it if you are not using the dev server.';
}

elements.playClip.addEventListener('click', playClip);
elements.clipAudio.addEventListener('ended', () => elements.waveform.classList.remove('is-playing'));
elements.clipAudio.addEventListener('pause', () => elements.waveform.classList.remove('is-playing'));
elements.submitGuess.addEventListener('click', submitGuess);
elements.resetPath.addEventListener('click', resetPath);
elements.seedForm.addEventListener('submit', saveSeed);
elements.refreshLibrary.addEventListener('click', () => loadCatalog({ forceRefresh: true }));
elements.exportCatalog.addEventListener('click', exportCatalogFile);
elements.searchInput.addEventListener('input', event => {
  state.searchQuery = event.target.value;
  renderOptions();
});
elements.newRound.addEventListener('click', () => {
  if (state.isGameOver) {
    state.round = 1;
    state.score = 0;
    state.streak = 0;
    state.isGameOver = false;
    state.currentClip = selectRandomClip();
    state.selectedPath = [];
    state.currentOptions = state.catalogTree;
    elements.newRound.textContent = 'Skip round';
    elements.resultCard.className = 'result-card';
    elements.resultMessage.textContent = 'New game started. Listen closely and make your first pick.';
    render();
    return;
  }

  nextRound();
});

initializeApp();
