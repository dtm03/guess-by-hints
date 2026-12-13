export const normalizeTitle = (title) =>
  title
    .toLowerCase()
    .replace(/^(the|a|an)\s+/, "")
    .replace(/[^a-z0-9]/g, "");

export const titlesMatch = (guess, title) =>
  normalizeTitle(guess) === normalizeTitle(title);
