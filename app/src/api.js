import axios from "axios";
import { ROUND_BATCH_SIZE } from "./config/gameConstants";
import { DEMO_ROUNDS } from "./data/demoRounds";
import { normalizeTitle } from "./utils/stringUtils";
import { extractGeminiText, parseBatch, parseRound } from "./utils/geminiParse";

const MAX_REMEMBERED_TITLES = 50;

const queues = { movie: [], book: [] };
const usedTitles = { movie: new Set(), book: new Set() };
const pendingBatches = { movie: null, book: null };

async function askGemini(mode, kind) {
  const response = await axios.post("/api/gemini", null, {
    params: { mode, kind },
  });
  return extractGeminiText(response.data);
}

export function isDemoMode() {
  return (
    process.env.REACT_APP_DEMO_MODE === "true" ||
    new URLSearchParams(window.location.search).get("demo") === "1"
  );
}

function shuffleDemoRounds(mode) {
  const rounds = [...DEMO_ROUNDS[mode]];
  for (let i = rounds.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [rounds[i], rounds[j]] = [rounds[j], rounds[i]];
  }
  return rounds.slice(0, ROUND_BATCH_SIZE);
}

async function queueBatch(mode) {
  try {
    const rounds = parseBatch(await askGemini(mode, "batch"), mode);
    const unused = rounds.filter(
      ({ title }) => !usedTitles[mode].has(normalizeTitle(title)),
    );
    queues[mode].push(...unused);
  } catch (error) {
    console.error(`Error fetching multiple ${mode}s:`, error);
  } finally {
    pendingBatches[mode] = null;
  }
}

async function fetchSingleRound(mode, onStatus) {
  try {
    onStatus(`Asking the AI for a single ${mode}…`);
    onStatus("Waiting for the AI's answer…");
    const text = await askGemini(mode, "single");

    onStatus("Formatting hints for the game…");
    const round = parseRound(text, mode);
    if (!round) {
      onStatus("Could not read the AI response — please try again.");
    }
    return round;
  } catch (error) {
    console.error(`Error fetching ${mode} and hints:`, error);
    onStatus("AI request failed — check your connection or API key.");
    return null;
  }
}

function fillQueueWithDemoRounds(mode, onStatus) {
  onStatus(`Demo mode: loading ${ROUND_BATCH_SIZE} sample ${mode}s (no API)…`);
  queues[mode].push(...shuffleDemoRounds(mode));
  onStatus(`Ready — ${queues[mode].length} demo round(s) queued`);
}

async function fillQueueFromAi(mode, onStatus) {
  onStatus(
    `Asking the AI for ${ROUND_BATCH_SIZE} ${mode}s (this can take 15–30 seconds)…`,
  );
  onStatus("Waiting for the AI's answer…");
  pendingBatches[mode] ??= queueBatch(mode);
  await pendingBatches[mode];

  onStatus("Turning the response into titles and hints…");
  const loaded = queues[mode].length;
  onStatus(
    loaded > 0
      ? `Ready — loaded ${loaded} round(s) for the next ${loaded} games`
      : "Batch didn't parse cleanly — trying one round at a time…",
  );
}

function takeQueuedRound(mode) {
  const round = queues[mode].shift();
  usedTitles[mode].add(normalizeTitle(round.title));
  if (usedTitles[mode].size > MAX_REMEMBERED_TITLES) {
    usedTitles[mode].clear();
  }
  return round;
}

async function tryGetRound(mode, onStatus, signal) {
  const queue = queues[mode];

  if (queue.length > 0) {
    onStatus(
      `Using a prepared round (${queue.length} left in this batch, no AI call)…`,
    );
  } else if (isDemoMode()) {
    fillQueueWithDemoRounds(mode, onStatus);
  } else {
    await fillQueueFromAi(mode, onStatus);
  }

  if (signal.aborted) return null;

  if (queue.length === 0) {
    return fetchSingleRound(mode, onStatus);
  }

  onStatus("Setting up your guessing round…");
  return takeQueuedRound(mode);
}

export async function getRound(mode, onStatus, signal) {
  const round = await tryGetRound(mode, onStatus, signal);
  if (round || signal.aborted) return round;

  onStatus("Retrying…");
  const retriedRound = await tryGetRound(mode, onStatus, signal);
  if (!retriedRound) {
    onStatus(
      "Could not load a round. Add ?demo=1 to the URL for offline sample data, or check app/.env.",
    );
  }
  return retriedRound;
}
