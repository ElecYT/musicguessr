import { AUDIO_SOURCE_OPTIONS, tracks } from './catalog.js';

const LEVELS = ['genre', 'subgenre', 'style', 'artist', 'title'];
const LEVEL_LABELS = ['Genre', 'Subgenre', 'Style', 'Artist', 'Song'];
const POINTS_BY_DEPTH = [100, 225, 400, 650, 900];
const TOTAL_ROUNDS = 5;
const SEARCH_RESULT_LIMIT = 18;

const catalogTree = buildTree(tracks);

const state = {
  score: 0,
  round: 1,
  streak: 0,
  currentClip: null,
  selectedPath: [],
  currentOptions: catalogTree,
  isGameOver: false,
  searchQuery: ''
};

const elements = {
  score: document.querySelector('#score'),
  round: document.querySelector('#round'),
  totalRounds: document.querySelector('#total-rounds'),
  streak: document.querySelector('#streak'),
  playClip: document.querySelector('#play-clip'),
  newRound: document.querySelector('#new-round'),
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
  audioOptions: document.querySelector('#audio-options')
};

elements.totalRounds.textContent = TOTAL_ROUNDS;
renderAudioOptions();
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
  const plural = trackCount === 1 ? 'track' : 'tracks';

  if (depth === LEVELS.length - 1) {
    return group[0].hint;
  }

  const nextKey = LEVELS[depth + 1];
  const nextCount = new Set(group.map(track => track[nextKey])).size;
  return `${trackCount} ${plural} · ${nextCount} ${LEVEL_LABELS[depth + 1].toLowerCase()}${nextCount === 1 ? '' : 's'} under ${name}.`;
}

function selectRandomClip() {
  const playableTracks = tracks.filter(track => track.clipUrl);
  const pool = playableTracks.length > 0 ? playableTracks : tracks;
  const index = Math.floor(Math.random() * pool.length);
  return pool[index];
}

function getCurrentOptions(path) {
  let options = catalogTree;
  for (const name of path) {
    const node = options.find(option => option.name === name);
    options = node?.children ?? [];
  }
  return options;
}

function render() {
  elements.score.textContent = state.score;
  elements.round.textContent = state.round;
  elements.streak.textContent = state.streak;
  elements.clipHint.textContent = state.currentClip.clipUrl
    ? state.currentClip.hint
    : 'No licensed clip URL is configured for this catalog row yet. Add a local /audio file or API preview URL to clipUrl.';
  elements.submitGuess.disabled = state.selectedPath.length === 0 || state.isGameOver;
  updateAudioPlayer();
  renderSelectedPath();
  renderOptions();
}

function updateAudioPlayer() {
  const hasClip = Boolean(state.currentClip.clipUrl);
  elements.playClip.disabled = !hasClip || state.isGameOver;
  elements.clipAudio.src = hasClip ? state.currentClip.clipUrl : '';
  elements.clipAudio.hidden = !hasClip;
  elements.audioSourceStatus.textContent = hasClip
    ? 'Playing a configured song preview URL.'
    : 'Add a licensed clipUrl in catalog.js to enable actual song playback.';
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
        description: result.path.join(' › '),
        path: result.path,
        tracks: [result],
        children: []
      }));
    });
    return;
  }

  const options = state.currentOptions;
  elements.catalogCount.textContent = `${options.length} option${options.length === 1 ? '' : 's'} at this level · ${tracks.length} songs in the catalog`;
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
  return tracks.filter(track => {
    const haystack = LEVELS.map(level => track[level]).join(' ').toLowerCase();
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
  state.currentOptions = catalogTree;
  state.searchQuery = '';
  elements.searchInput.value = '';
  elements.resultCard.className = 'result-card';
  elements.resultMessage.textContent = 'Back at the top. Browse the main genres or search the expanded catalog.';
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
  state.currentOptions = catalogTree;
  render();
}

function playClip() {
  if (!state.currentClip.clipUrl) {
    elements.resultMessage.textContent = 'This catalog row needs a licensed clipUrl before actual song audio can play.';
    return;
  }

  elements.clipAudio.currentTime = 0;
  elements.clipAudio.play();
  elements.waveform.classList.add('is-playing');
}

elements.playClip.addEventListener('click', playClip);
elements.clipAudio.addEventListener('ended', () => elements.waveform.classList.remove('is-playing'));
elements.clipAudio.addEventListener('pause', () => elements.waveform.classList.remove('is-playing'));
elements.submitGuess.addEventListener('click', submitGuess);
elements.resetPath.addEventListener('click', resetPath);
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
    state.currentOptions = catalogTree;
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
