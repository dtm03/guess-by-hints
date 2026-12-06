/** Text from all content parts (Gemini may split or add thinking metadata). */
export function extractGeminiText(data) {
  const parts = data?.candidates?.[0]?.content?.parts;
  if (!parts?.length) return "";
  return parts
    .map((part) => part.text)
    .filter(Boolean)
    .join("\n")
    .trim();
}

function cleanLine(line) {
  return line
    .trim()
    .replace(/^\*\*|\*\*$/g, "")
    .trim();
}

export function parseTitleAndHints(text, mode) {
  const titlePrefix = mode === "movie" ? /^Movie:\s*/i : /^Book:\s*/i;
  const lines = text
    .split("\n")
    .map(cleanLine)
    .filter((line) => line.length > 0);

  let title = "";
  const hints = [];

  for (const line of lines) {
    if (titlePrefix.test(line)) {
      title = line.replace(titlePrefix, "").trim();
      continue;
    }
    const hintMatch = line.match(/^Hint\s*(\d+)\s*:\s*(.*)$/i);
    if (hintMatch) {
      const body = hintMatch[2].trim();
      if (body) hints.push(body);
    }
  }

  return { title, hints };
}

function blocksFromSeparators(text) {
  return text
    .split("---")
    .map((block) => block.trim())
    .filter((block) => block.length > 0);
}

function blocksFromTitleLines(text, mode) {
  const titleLine = mode === "movie" ? /^Movie:/gim : /^Book:/gim;
  const matches = [...text.matchAll(titleLine)];
  if (matches.length <= 1) return [];

  const blocks = [];
  for (let i = 0; i < matches.length; i++) {
    const start = matches[i].index;
    const end =
      i + 1 < matches.length ? matches[i + 1].index : text.length;
    blocks.push(text.slice(start, end).trim());
  }
  return blocks;
}

export function parseBatchBlocks(text, mode) {
  const answerKey = mode === "movie" ? "movie" : "book";

  let rawBlocks = blocksFromSeparators(text);
  if (rawBlocks.length < 3) {
    rawBlocks = blocksFromTitleLines(text, mode);
  }
  if (rawBlocks.length === 0 && text.trim()) {
    rawBlocks = [text.trim()];
  }

  return rawBlocks
    .map((block) => {
      const { title, hints } = parseTitleAndHints(block, mode);
      return { [answerKey]: title, hints };
    })
    .filter((entry) => {
      const t = entry[answerKey];
      return t && entry.hints.length >= 5;
    });
}
