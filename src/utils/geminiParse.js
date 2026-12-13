import { HINTS_PER_ROUND } from "../config/gameConstants";

export function extractGeminiText(data) {
  const parts = data?.candidates?.[0]?.content?.parts ?? [];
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

export function parseRound(text, mode) {
  const titlePrefix = new RegExp(`^${mode}:\\s*`, "i");
  let title = "";
  const hints = [];

  for (const line of text.split("\n").map(cleanLine)) {
    if (titlePrefix.test(line)) {
      title = line.replace(titlePrefix, "").trim();
      continue;
    }
    const hint = line.match(/^Hint\s*\d+\s*:\s*(.*)$/i)?.[1].trim();
    if (hint) hints.push(hint);
  }

  return title && hints.length >= HINTS_PER_ROUND ? { title, hints } : null;
}

function blocksFromSeparators(text) {
  return text
    .split("---")
    .map((block) => block.trim())
    .filter(Boolean);
}

function blocksFromTitleLines(text, mode) {
  const starts = [...text.matchAll(new RegExp(`^${mode}:`, "gim"))].map(
    (match) => match.index,
  );
  if (starts.length <= 1) return [];
  return starts.map((start, i) => text.slice(start, starts[i + 1]).trim());
}

export function parseBatch(text, mode) {
  let blocks = blocksFromSeparators(text);
  if (blocks.length < 3) {
    blocks = blocksFromTitleLines(text, mode);
  }
  if (blocks.length === 0) {
    blocks = [text];
  }
  return blocks.map((block) => parseRound(block, mode)).filter(Boolean);
}
