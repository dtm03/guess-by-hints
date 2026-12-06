import axios from "axios";
import { DEMO_ROUNDS } from "./data/demoRounds";
import { normalizeTitle } from "./utils/stringUtils";
import {
  extractGeminiText,
  parseBatchBlocks,
  parseTitleAndHints,
} from "./utils/geminiParse";

const GENERATION_DEFAULTS = {
  thinkingConfig: { thinkingBudget: 0 },
};

const isDevelopment = process.env.NODE_ENV === "development";
const API_KEY = process.env.REACT_APP_GEMINI_API_KEY;

const makeGeminiRequest = async (requestBody) => {
  if (isDevelopment && API_KEY) {
    return await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${API_KEY}`,
      requestBody,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }

  return await axios.post("/api/gemini", requestBody, {
    headers: {
      "Content-Type": "application/json",
    },
  });
};

/** How many rounds one batch AI request tries to generate. */
export const ROUND_BATCH_SIZE = 8;

export function isDemoMode() {
  if (process.env.REACT_APP_DEMO_MODE === "true") return true;
  if (typeof window !== "undefined") {
    return new URLSearchParams(window.location.search).get("demo") === "1";
  }
  return false;
}

function shuffleDemoRounds(mode) {
  const rounds = [...DEMO_ROUNDS[mode]];
  for (let i = rounds.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [rounds[i], rounds[j]] = [rounds[j], rounds[i]];
  }
  return rounds.slice(0, ROUND_BATCH_SIZE);
}

const queues = {
  movie: [],
  book: [],
};
const usedTitles = {
  movie: new Set(),
  book: new Set(),
};

const PROMPTS = {
  movie: {
    batch: `Generate 8 different popular movie titles with 5 hints each. Make sure they are all different movies from various genres and decades. 
Format it as follows for each movie:
Movie: [Movie Title]
Hint 1: [Challenging hint]
Hint 2: [Moderately challenging hint]
Hint 3: [Moderate hint]
Hint 4: [Easier hint]
Hint 5: [Easiest hint]

---

Repeat this format for all 8 movies. Make sure to include the --- separator between movies.`,
    single: `Give me a movie title of a rather popular movie and five hints to help someone guess the movie. 
Format it as follows:
Movie: [Movie Title]
Hint 1: [Challenging hint]
Hint 2: [Moderately challenging hint]
Hint 3: [Moderate hint]
Hint 4: [Easier hint]
Hint 5: [Easiest hint]

Make sure to follow this exact format with proper line breaks.`,
    label: "Movie: ",
  },
  book: {
    batch: `Generate 8 different popular book titles with 5 hints each. Make sure they are all different books from various genres and decades. 
Format it as follows for each book:
Book: [Book Title]
Hint 1: [Challenging hint]
Hint 2: [Moderately challenging hint]
Hint 3: [Moderate hint]
Hint 4: [Easier hint]
Hint 5: [Easiest hint]

---

Repeat this format for all 8 books. Make sure to include the --- separator between books.`,
    single: `Give me a book title of a rather popular book and five hints to help someone guess the book. 
Format it as follows:
Book: [Book Title]
Hint 1: [Challenging hint]
Hint 2: [Moderately challenging hint]
Hint 3: [Moderate hint]
Hint 4: [Easier hint]
Hint 5: [Easiest hint]

Make sure to follow this exact format with proper line breaks.`,
    label: "Book: ",
  },
};

async function getMultiple(mode) {
  const { batch } = PROMPTS[mode];
  try {
    const response = await makeGeminiRequest({
      contents: [{ parts: [{ text: batch }] }],
      generationConfig: {
        temperature: 0.8,
        maxOutputTokens: 8192,
        ...GENERATION_DEFAULTS,
      },
    });

    const result = extractGeminiText(response.data);
    return parseBatchBlocks(result, mode);
  } catch (error) {
    console.error(`Error fetching multiple ${mode}s:`, error);
    return [];
  }
}

export async function getRoundAndHints(mode, onStatus) {
  const say = (message) => {
    if (onStatus) onStatus(message);
  };

  const answerKey = mode === "movie" ? "movie" : "book";
  const modeLabel = mode === "movie" ? "movies" : "books";
  const queueBefore = queues[mode].length;

  if (queueBefore === 0) {
    if (isDemoMode()) {
      say(`Demo mode: loading ${ROUND_BATCH_SIZE} sample ${modeLabel} (no API)…`);
      queues[mode].push(...shuffleDemoRounds(mode));
      say(`Ready — ${queues[mode].length} demo round(s) queued`);
    } else {
      say(
        `Asking the AI for ${ROUND_BATCH_SIZE} ${modeLabel} (this can take 15–30 seconds)…`
      );
      say("Waiting for the AI's answer…");

      const fresh = await getMultiple(mode);

      say("Turning the response into titles and hints…");
      const unused = fresh.filter((item) => {
        const title = item[answerKey];
        return !usedTitles[mode].has(normalizeTitle(title));
      });
      queues[mode].push(...unused);

      if (unused.length > 0) {
        say(
          `Ready — loaded ${unused.length} round(s) for the next ${unused.length} games`
        );
      } else {
        say("Batch didn't parse cleanly — trying one round at a time…");
      }
    }
  } else {
    say(
      `Using a prepared round (${queueBefore} left in this batch, no AI call)…`
    );
  }

  if (queues[mode].length > 0) {
    say("Setting up your guessing round…");
    const item = queues[mode].shift();
    const title = item[answerKey];
    usedTitles[mode].add(normalizeTitle(title));
    if (usedTitles[mode].size > 50) {
      usedTitles[mode].clear();
    }
    return item;
  }

  if (isDemoMode()) {
    say("Reloading demo rounds…");
    queues[mode].push(...shuffleDemoRounds(mode));
    if (queues[mode].length > 0) {
      return queues[mode].shift();
    }
    return null;
  }

  try {
    say(`Asking the AI for a single ${mode === "movie" ? "movie" : "book"}…`);
    say("Waiting for the AI's answer…");

    const response = await makeGeminiRequest({
      contents: [{ parts: [{ text: PROMPTS[mode].single }] }],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 1024,
        ...GENERATION_DEFAULTS,
      },
    });

    say("Formatting hints for the game…");
    const result = extractGeminiText(response.data);
    const { title, hints } = parseTitleAndHints(result, mode);
    if (!title || hints.length < 5) {
      say("Could not read the AI response — please try again.");
      return null;
    }

    return { [answerKey]: title, hints };
  } catch (error) {
    console.error(`Error fetching ${mode} and hints:`, error);
    say("AI request failed — check your connection or API key.");
    return null;
  }
}
