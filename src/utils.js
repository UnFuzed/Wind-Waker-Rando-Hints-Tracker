function normalize(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/['']/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function parseList(text) {
  return text
    .split(/\r?\n/)
    .map((line) => line.replace(/^\s*-\s*/, "").trim())
    .filter(Boolean);
}

function clampNumber(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export { normalize, parseList, clampNumber };